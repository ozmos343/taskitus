(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function i(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=i(s);fetch(s.href,r)}})();var Ai={PLAYER_IFRAME_DURATION_MS:800,PLAYER_HIT_FLASH_DURATION_MS:110,KNOCKBACK_INITIAL_VELOCITY:260,KNOCKBACK_DURATION_MS:220,SOFT_SEPARATION_FORCE:90,MAX_DELTA_TIME_SEC:.05},Si=class{static handlePlayerHit(e,t,i,n){if(e.iFrameTimeMs>0)return!1;const s=Math.max(1,t-(e.stats.armor||0)),r=Math.max(1,Math.round(s*e.stats.damageTakenMultiplier));if(e.shield>0)if(e.shield>=r)e.shield-=r;else{const h=r-e.shield;e.shield=0,e.currentHp=Math.max(0,e.currentHp-h)}else e.currentHp=Math.max(0,e.currentHp-r);e.iFrameTimeMs=Ai.PLAYER_IFRAME_DURATION_MS,e.hitFlashTimeMs=Ai.PLAYER_HIT_FLASH_DURATION_MS;let a=e.x-i,o=e.y-n;a===0&&o===0&&(a=-e.facingX||1,o=-e.facingY||0);const l=Math.hypot(a,o)||1,c=a/l,d=o/l;return e.knockbackVx=c*Ai.KNOCKBACK_INITIAL_VELOCITY,e.knockbackVy=d*Ai.KNOCKBACK_INITIAL_VELOCITY,e.knockbackTimeMs=Ai.KNOCKBACK_DURATION_MS,!0}static updatePlayerCombatTimers(e,t){const i=t*1e3;if(e.iFrameTimeMs>0&&(e.iFrameTimeMs=Math.max(0,e.iFrameTimeMs-i)),e.hitFlashTimeMs>0&&(e.hitFlashTimeMs=Math.max(0,e.hitFlashTimeMs-i)),e.knockbackTimeMs>0){const n=Math.max(0,e.knockbackTimeMs/Ai.KNOCKBACK_DURATION_MS);e.x+=e.knockbackVx*n*t,e.y+=e.knockbackVy*n*t,e.knockbackTimeMs=Math.max(0,e.knockbackTimeMs-i),e.knockbackTimeMs===0&&(e.knockbackVx=0,e.knockbackVy=0)}}static applyEnemySeparation(e,t){const i=e.length;for(let n=0;n<i;n++){const s=e[n];if(!s.dead)for(let r=n+1;r<i;r++){const a=e[r];if(a.dead)continue;const o=a.x-s.x,l=a.y-s.y,c=s.radius+a.radius,d=o*o+l*l;if(d<c*c&&d>1e-4){const h=Math.sqrt(d),u=(c-h)*.5,m=o/h,v=l/h;s.x-=m*u*.8,s.y-=v*u*.8,a.x+=m*u*.8,a.y+=v*u*.8}}}}static resolveTerrainCollisions(e,t){for(let i=0;i<t.length;i++){const n=t[i];if(n.isAABB){const s=n.width*.5,r=n.height*.5,a=n.x-s,o=n.x+s,l=n.y-r,c=n.y+r,d=Math.max(a,Math.min(e.x,o)),h=Math.max(l,Math.min(e.y,c)),u=e.x-d,m=e.y-h,v=u*u+m*m;if(v<e.radius*e.radius){const M=Math.sqrt(v);if(M>1e-4){const p=e.radius-M;e.x+=u/M*p,e.y+=m/M*p}else{const p=Math.abs(e.x-a),f=Math.abs(o-e.x),y=Math.abs(e.y-l),E=Math.abs(c-e.y),_=Math.min(p,f,y,E);_===p?e.x=a-e.radius:_===f?e.x=o+e.radius:_===y?e.y=l-e.radius:e.y=c+e.radius}}}else{const s=e.x-n.x,r=e.y-n.y,a=e.radius+n.radius,o=s*s+r*r;if(o<a*a&&o>1e-4){const l=Math.sqrt(o),c=a-l;e.x+=s/l*c,e.y+=r/l*c}}}}static constrainToBounds(e,t){if(!t)return!1;let i=!1;return e.x-e.radius<t.minX?(e.x=t.minX+e.radius,i=!0):e.x+e.radius>t.maxX&&(e.x=t.maxX-e.radius,i=!0),e.y-e.radius<t.minY?(e.y=t.minY+e.radius,i=!0):e.y+e.radius>t.maxY&&(e.y=t.maxY-e.radius,i=!0),i}},Vo=class{cellSize;grid;constructor(e=75){this.cellSize=e,this.grid=new Map}clear(){this.grid.clear()}getKey(e,t){return`${e}:${t}`}insert(e){const t=Math.floor((e.x-e.radius)/this.cellSize),i=Math.floor((e.x+e.radius)/this.cellSize),n=Math.floor((e.y-e.radius)/this.cellSize),s=Math.floor((e.y+e.radius)/this.cellSize);for(let r=t;r<=i;r++)for(let a=n;a<=s;a++){const o=this.getKey(r,a);let l=this.grid.get(o);l||(l=[],this.grid.set(o,l)),l.push(e)}}queryCircle(e,t,i){const n=Math.floor((e-i)/this.cellSize),s=Math.floor((e+i)/this.cellSize),r=Math.floor((t-i)/this.cellSize),a=Math.floor((t+i)/this.cellSize),o=new Map;i*i;for(let l=n;l<=s;l++)for(let c=r;c<=a;c++){const d=this.getKey(l,c),h=this.grid.get(d);if(h)for(let u=0;u<h.length;u++){const m=h[u];if(!o.has(m.id)){const v=m.x-e,M=m.y-t,p=i+m.radius;v*v+M*M<=p*p&&o.set(m.id,m)}}}return Array.from(o.values())}queryPoint(e,t){const i=Math.floor(e/this.cellSize),n=Math.floor(t/this.cellSize),s=this.getKey(i,n);return this.grid.get(s)||[]}},Wo=class{hooks=new Map;register(e,t){this.hooks.set(e,t)}get(e){return this.hooks.get(e)}dispatchTick(e,t,i){t.player.abilities.forEach(n=>{const s=this.hooks.get(n.definitionId);s?.onTick&&s.onTick({sim:e,state:t,instance:n,dtSec:i})})}dispatchEquip(e,t){const i=this.hooks.get(t.definitionId);i?.onEquip&&i.onEquip(e,t)}dispatchUnequip(e,t){if(t.artifactCleanups){for(const n of t.artifactCleanups)try{n()}catch(s){console.error(`Error in artifactCleanup for ${t.definitionId}:`,s)}t.artifactCleanups=[]}const i=this.hooks.get(t.definitionId);i?.onUnequip&&i.onUnequip(e,t)}dispatchHit(e,t,i,n,s,r){t.player.abilities.forEach(a=>{const o=this.hooks.get(a.definitionId);o?.onHit&&o.onHit({sim:e,state:t,instance:a,enemy:i,damage:n,sourceType:s,sourceObj:r})})}dispatchKill(e,t,i,n,s){t.player.abilities.forEach(r=>{const a=this.hooks.get(r.definitionId);a?.onKill&&a.onKill({sim:e,state:t,instance:r,enemy:i,killX:n,killY:s})})}dispatchDamaged(e,t,i){t.player.abilities.forEach(n=>{const s=this.hooks.get(n.definitionId);s?.onDamaged&&s.onDamaged({sim:e,state:t,instance:n,damageAmount:i})})}dispatchRevive(e){this.hooks.forEach(t=>{t.onRevive&&t.onRevive(e)})}},Ot={hex_packet:{id:"hex_packet",name:"Hex Packet",category:"projectile",archetypes:["aggressive"],icon:"0x01",description:"Fires high-frequency hex-encoded data packets toward hostile addresses.",baseStats:{damage:18,cooldownMs:480,radius:5,projectileSpeed:380,projectileCount:1,pierce:0,ricochet:0,durationMs:1400,tickRateMs:0,range:400},statGrowth:{damagePerLevel:4,cooldownReductionPerLevel:30,radiusPerLevel:.5,projectileCountLevels:[3,6,9],pierceLevels:[5,10]},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Ricochet Bus",tagline:"Deflects off enemies and obstacles",description:"+2 Ricochets and +15% packet bounce velocity.",mutationKey:"ricochet_bus",statDeltas:{ricochet:2}},{branchIndex:1,name:"Piercing Rail",tagline:"Linear packet penetration",description:"+3 Pierce and +40% projectile speed.",mutationKey:"piercing_rail",statDeltas:{pierce:3,projectileSpeed:520}}],tier2:[{branchIndex:0,name:"Burst Pipeline",tagline:"Quad packet clusters",description:"+2 Projectiles per salvo and -20% cooldown.",mutationKey:"burst_pipeline",statDeltas:{projectileCount:2,cooldownMs:320}},{branchIndex:1,name:"Payload Exploit",tagline:"Impact detonation",description:"Packets trigger 35px micro-burst AoE on hit.",mutationKey:"payload_exploit",statDeltas:{damage:10}}],tier3:[{branchIndex:0,name:"Kernel Railgun",tagline:"Infinite pierce relativistic beam",description:"Fires continuous piercing beams dealing 250% damage.",mutationKey:"kernel_railgun",statDeltas:{damage:45,pierce:99}},{branchIndex:1,name:"Storm Bus Multiplexer",tagline:"360-degree omni-directional packet spray",description:"Fires 12 ricocheting packets in all directions.",mutationKey:"storm_bus",statDeltas:{projectileCount:8,ricochet:4}}]}},phantom_rounds:{id:"phantom_rounds",name:"Phantom Rounds",category:"projectile",archetypes:["aggressive","utility"],icon:"0x02",description:"Phasing projectiles that pass freely through server racks and monoliths.",baseStats:{damage:24,cooldownMs:700,radius:6,projectileSpeed:340,projectileCount:1,pierce:1,ricochet:0,durationMs:1800,tickRateMs:0,range:450},statGrowth:{damagePerLevel:6,cooldownReductionPerLevel:40,radiusPerLevel:1,pierceLevels:[4,8]},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Ghost Echoes",tagline:"Trailing phantom wake",description:"Leaves a damaging slipstream behind every projectile.",mutationKey:"ghost_echoes"},{branchIndex:1,name:"Critical Warp",tagline:"Distance amplifier",description:"Deals up to +80% more damage the further it travels.",mutationKey:"critical_warp"}],tier2:[{branchIndex:0,name:"Specter Barrage",tagline:"Triple phantom barrage",description:"+2 Phasing projectiles.",mutationKey:"specter_barrage",statDeltas:{projectileCount:2}},{branchIndex:1,name:"Phase Siphon",tagline:"Extracts data through walls",description:"Pulls XP orbs from beyond terrain when striking enemies.",mutationKey:"phase_siphon"}],tier3:[{branchIndex:0,name:"Void Harvester",tagline:"Total matter phase",description:"Projectiles consume obstacles to double in size and damage.",mutationKey:"void_harvester",statDeltas:{damage:60,radius:14}},{branchIndex:1,name:"Ethereal Singularity",tagline:"Spawns black hole on termination",description:"Projectiles collapse into micro-singularities at max range.",mutationKey:"ethereal_singularity"}]}},chain_arc:{id:"chain_arc",name:"Chain Arc",category:"projectile",archetypes:["aggressive","disruptive"],icon:"0x03",description:"High-voltage electric packet leaping between nearby ICE chassis.",baseStats:{damage:15,cooldownMs:850,radius:4,projectileSpeed:420,projectileCount:1,pierce:0,ricochet:3,durationMs:1200,tickRateMs:0,range:350},statGrowth:{damagePerLevel:3,cooldownReductionPerLevel:45,radiusPerLevel:.5},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Static Web",tagline:"Arcs link together",description:"Chain jumps leave behind an electric tether that damages pass-through.",mutationKey:"static_web"},{branchIndex:1,name:"Overcharge Surge",tagline:"Damage increases each leap",description:"Each subsequent jump deals +25% compounding damage.",mutationKey:"overcharge_surge"}],tier2:[{branchIndex:0,name:"Tesla Matrix",tagline:"+4 Arc Jumps",description:"Can jump across entire screens to clear dense swarms.",mutationKey:"tesla_matrix",statDeltas:{ricochet:4}},{branchIndex:1,name:"EMP Stun Arc",tagline:"Micro-stun on leap",description:"Enemies hit are paralyzed for 300ms.",mutationKey:"emp_stun_arc"}],tier3:[{branchIndex:0,name:"Lightning Storm Kernel",tagline:"Permanent lightning storm",description:"Fires 4 arcs simultaneously that branch infinitely.",mutationKey:"lightning_storm",statDeltas:{projectileCount:3,damage:30}},{branchIndex:1,name:"Superconductor Arc",tagline:"Infinite loop recursion",description:"Arcs can jump back and forth between the same 2 targets.",mutationKey:"superconductor_arc"}]}},sigil_broadcast:{id:"sigil_broadcast",name:"Sigil Broadcast",category:"aoe",archetypes:["aggressive","defensive"],icon:"0x04",description:"Deploys an expanding electromagnetic sigil ring that damages all ICE inside.",baseStats:{damage:16,cooldownMs:1600,radius:70,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:1200,tickRateMs:200,range:0},statGrowth:{damagePerLevel:3,cooldownReductionPerLevel:80,radiusPerLevel:8,durationPerLevel:100},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Resonant Frequency",tagline:"Continuous inward pulse",description:"Pulls nearby enemies 20% toward the center of the broadcast.",mutationKey:"resonant_frequency"},{branchIndex:1,name:"Disruption Wave",tagline:"Peripheral knockback",description:"Outer ring violently knocks enemies outward on initial expansion.",mutationKey:"disruption_wave"}],tier2:[{branchIndex:0,name:"Harmonic Resonance",tagline:"Double ring pulse",description:"Deploys a second outer echo ring at 1.5x radius.",mutationKey:"harmonic_resonance",statDeltas:{radius:30}},{branchIndex:1,name:"Glitch Modulation",tagline:"Memetic scrambling",description:"Enemies caught inside suffer -30% movement speed.",mutationKey:"glitch_modulation"}],tier3:[{branchIndex:0,name:"Subnet Obliterator",tagline:"Massive arena-wide broadcast",description:"+100px radius and +150% tick rate damage.",mutationKey:"subnet_obliterator",statDeltas:{radius:100,damage:35}},{branchIndex:1,name:"Permanent Antenna",tagline:"Always-on broadcast tether",description:"Sigil remains permanently centered around player.",mutationKey:"permanent_antenna"}]}},shock_pulse:{id:"shock_pulse",name:"Shock Pulse",category:"aoe",archetypes:["defensive","reactive"],icon:"0x05",description:"Instantaneous high-voltage explosion around your process chassis.",baseStats:{damage:28,cooldownMs:2200,radius:65,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:150,tickRateMs:150,range:0},statGrowth:{damagePerLevel:7,cooldownReductionPerLevel:110,radiusPerLevel:6},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Superconductor Pulse",tagline:"Zero-resistance blast",description:"Destroys all incoming hostile projectiles in radius.",mutationKey:"superconductor_pulse"},{branchIndex:1,name:"EMP Stun Blast",tagline:"Hardware freeze",description:"Stuns hit targets for 600ms.",mutationKey:"emp_stun_blast"}],tier2:[{branchIndex:0,name:"Aftershock",tagline:"Secondary delayed detonation",description:"Triggers a second pulse 350ms later for 75% damage.",mutationKey:"aftershock"},{branchIndex:1,name:"Capacitor Overdrive",tagline:"Damage scales with enemy count",description:"Gains +5% damage per enemy caught in the blast.",mutationKey:"capacitor_overdrive"}],tier3:[{branchIndex:0,name:"Supernova Pulse",tagline:"Screen-clearing shockwave",description:"Massive 160px shockwave dealing 120 damage.",mutationKey:"supernova_pulse",statDeltas:{radius:80,damage:60}},{branchIndex:1,name:"Reactive Feedback Core",tagline:"Triggers automatically on taking hit",description:"Shock pulse immediately discharges whenever player loses HP.",mutationKey:"reactive_core"}]}},emp_burst:{id:"emp_burst",name:"EMP Burst",category:"aoe",archetypes:["disruptive"],icon:"0x06",description:"High-energy localized EMP that disables shields and corrupts clock timers.",baseStats:{damage:22,cooldownMs:2600,radius:80,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:300,tickRateMs:150,range:0},statGrowth:{damagePerLevel:5,cooldownReductionPerLevel:120,radiusPerLevel:7},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Cascade Detonation",tagline:"Chained explosions",description:"Enemies killed by EMP release micro-EMPs.",mutationKey:"cascade_detonation"},{branchIndex:1,name:"Firewall Shatter",tagline:"Armor stripping",description:"Removes 100% of tank armor and shields.",mutationKey:"firewall_shatter"}],tier2:[{branchIndex:0,name:"Static Field Infusion",tagline:"Leaves persistent storm",description:"Zone lingers for 2.5s dealing continuous tick damage.",mutationKey:"static_storm"},{branchIndex:1,name:"Subroutine Jammer",tagline:"Halts enemy attack timers",description:"Enemies cannot fire projectiles for 3s.",mutationKey:"subroutine_jammer"}],tier3:[{branchIndex:0,name:"Null Pulse Omega",tagline:"Global subnet reboot",description:"Deals 200 damage and stuns entire zone for 1.5s.",mutationKey:"null_omega",statDeltas:{damage:80,radius:100}},{branchIndex:1,name:"Entropy Generator",tagline:"Convert ICE into data packets",description:"Enemies killed instantly drop 2x data shards.",mutationKey:"entropy_gen"}]}},process_thread:{id:"process_thread",name:"Process Thread",category:"melee",archetypes:["aggressive","channeled"],icon:"0x07",description:"Rapidly orbiting pointer thread that carves through ICE like a laser scalpel.",baseStats:{damage:14,cooldownMs:400,radius:45,projectileSpeed:6.5,projectileCount:1,pierce:99,ricochet:0,durationMs:0,tickRateMs:100,range:45},statGrowth:{damagePerLevel:3,radiusPerLevel:4,cooldownReductionPerLevel:20},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Wide Fork",tagline:"Dual thread fork",description:"Adds a second opposing pointer thread (180° offset).",mutationKey:"wide_fork",statDeltas:{projectileCount:1}},{branchIndex:1,name:"Interrupt Counter-Slash",tagline:"Defensive parry",description:"Pointers block enemy projectiles and strike with +40% damage.",mutationKey:"counter_slash",statDeltas:{damage:8}}],tier2:[{branchIndex:0,name:"Quad Hyper-Thread",tagline:"4 concurrent threads",description:"Orbits 4 blades in an impenetrable perimeter ring.",mutationKey:"quad_thread",statDeltas:{projectileCount:2}},{branchIndex:1,name:"Tether Extension",tagline:"Extended reach",description:"+30px orbit distance and +50% rotation velocity.",mutationKey:"tether_extension",statDeltas:{radius:30}}],tier3:[{branchIndex:0,name:"Kernel Decapitator",tagline:"Massive execution wheel",description:"8 synchronized hyper-threads dealing 3x critical damage.",mutationKey:"kernel_decapitator",statDeltas:{projectileCount:4,damage:30}},{branchIndex:1,name:"Singularity Loom",tagline:"Draws victims into blender",description:"Pointer pulls enemies into melee radius continuously.",mutationKey:"singularity_loom"}]}},phase_burst:{id:"phase_burst",name:"Phase Burst",category:"melee",archetypes:["aggressive"],icon:"0x08",description:"High-speed radial dash cleave that obliterates close-range targets.",baseStats:{damage:32,cooldownMs:1400,radius:40,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:120,tickRateMs:60,range:40},statGrowth:{damagePerLevel:7,cooldownReductionPerLevel:60,radiusPerLevel:4},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Afterimage Strike",tagline:"Delayed double-strike",description:"Cleaves again after 200ms at player facing direction.",mutationKey:"afterimage_strike"},{branchIndex:1,name:"Void Execution",tagline:"Executes low-HP targets",description:"Instantly destroys non-boss enemies under 30% HP.",mutationKey:"void_execution"}],tier2:[{branchIndex:0,name:"Phase Dash Cleave",tagline:"Teleports forward 50px",description:"Player dashes forward while cleaving, gaining 200ms i-frames.",mutationKey:"phase_dash"},{branchIndex:1,name:"Armor Rend",tagline:"Permanent defense reduction",description:"Survivors take +40% damage from all sources for 4s.",mutationKey:"armor_rend"}],tier3:[{branchIndex:0,name:"Zero-Point Annihilation",tagline:"Colossal 360-degree cleave",description:"100px cleave radius dealing 140 base damage.",mutationKey:"zero_point",statDeltas:{radius:50,damage:70}},{branchIndex:1,name:"Chain Phase Slasher",tagline:"Resets cooldown on kill",description:"Killing an enemy immediately refreshes Phase Burst.",mutationKey:"chain_slasher"}]}},null_field:{id:"null_field",name:"Null Field",category:"terrain",archetypes:["disruptive","utility"],icon:"0x09",description:"Rewrites ground subnet coordinates into a corrupt, sticky sinkhole.",baseStats:{damage:10,cooldownMs:2500,radius:65,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:4e3,tickRateMs:250,range:0},statGrowth:{damagePerLevel:2.5,cooldownReductionPerLevel:90,durationPerLevel:300,radiusPerLevel:5},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Gravity Singularity",tagline:"Violent vortex pull",description:"Strongly sucks all nearby enemies toward center.",mutationKey:"gravity_vortex"},{branchIndex:1,name:"Corrosive Quicksand",tagline:"Extreme friction",description:"Reduces enemy speed by 60% inside the field.",mutationKey:"corrosive_sink"}],tier2:[{branchIndex:0,name:"Expanded Sector",tagline:"Double zone area",description:"+40px field radius.",mutationKey:"expanded_sector",statDeltas:{radius:40}},{branchIndex:1,name:"Memory Erosion",tagline:"Permanent HP leak",description:"Targets retain damage tick for 3s after leaving zone.",mutationKey:"erosion"}],tier3:[{branchIndex:0,name:"Event Horizon",tagline:"Unescapable black void",description:"Deals 4x damage and completely traps normal enemies.",mutationKey:"event_horizon",statDeltas:{damage:30}},{branchIndex:1,name:"Sector Rewrite Engine",tagline:"Permanent persistent zones",description:"Zones last 12 seconds and multiple can coexist.",mutationKey:"sector_rewrite",statDeltas:{durationMs:8e3}}]}},hex_barrier:{id:"hex_barrier",name:"Hex Barrier",category:"terrain",archetypes:["defensive"],icon:"0x0A",description:"Erects glowing wireframe grid walls that block enemies and vaporize bullets.",baseStats:{damage:15,cooldownMs:3200,radius:40,projectileSpeed:0,projectileCount:2,pierce:99,ricochet:0,durationMs:4500,tickRateMs:300,range:80},statGrowth:{damagePerLevel:3,durationPerLevel:350,cooldownReductionPerLevel:100},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Reflective Mirror",tagline:"Reflects incoming fire",description:"Reflects enemy projectiles back at source with 2x damage.",mutationKey:"reflect_mirror"},{branchIndex:1,name:"Tesla Fence",tagline:"Electrified barbed wire",description:"Zaps enemies touching wall for heavy contact damage.",mutationKey:"tesla_fence",statDeltas:{damage:15}}],tier2:[{branchIndex:0,name:"Citadel Perimeter",tagline:"+2 Barrier Pillars",description:"Creates a fortress box around the player.",mutationKey:"citadel_box",statDeltas:{projectileCount:2}},{branchIndex:1,name:"Hardened Lattice",tagline:"Immune to heavy enemies",description:"Tanks and bosses are pushed back on contact.",mutationKey:"hardened_lattice"}],tier3:[{branchIndex:0,name:"Total Lockdown Wall",tagline:"Impenetrable perimeter",description:"Hex barriers last 10s and emit periodic shock pulses.",mutationKey:"total_lockdown",statDeltas:{durationMs:5500}},{branchIndex:1,name:"Lattice Overcharge",tagline:"Explodes when expiring",description:"Barriers detonate for 150 AoE damage on expiration.",mutationKey:"lattice_overcharge"}]}},daemon_wisp:{id:"daemon_wisp",name:"Daemon Wisp",category:"summon",archetypes:["aggressive","utility"],icon:"0x0B",description:"Summons a bound feral daemon that independently tracks and assaults ICE.",baseStats:{damage:12,cooldownMs:4e3,radius:10,projectileSpeed:210,projectileCount:1,pierce:99,ricochet:0,durationMs:999999,tickRateMs:500,range:220},statGrowth:{damagePerLevel:3,projectileCountLevels:[4,8,12]},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Duplication Cluster",tagline:"Split into twins",description:"Summons 2 smaller wisps that swarm the same target.",mutationKey:"duplication_cluster",statDeltas:{projectileCount:1}},{branchIndex:1,name:"Kamikaze Detonator",tagline:"Explosive death burst",description:"Wisps explode for 60 AoE damage when defeated or expiring.",mutationKey:"kamikaze_wisp"}],tier2:[{branchIndex:0,name:"Feral Frenzy",tagline:"+50% minion speed & attack rate",description:"Wisps attack twice as frequently.",mutationKey:"feral_frenzy",statDeltas:{projectileSpeed:300,tickRateMs:250}},{branchIndex:1,name:"Vampiric Leech",tagline:"Minion attacks heal player",description:"Wisps heal player for 1 HP on every 5th strike.",mutationKey:"vampiric_wisp"}],tier3:[{branchIndex:0,name:"Arch-Daemon Lord",tagline:"Massive guardian beast",description:"Transforms wisps into a giant Arch-Daemon dealing 4x damage.",mutationKey:"arch_daemon",statDeltas:{damage:45,radius:22}},{branchIndex:1,name:"Daemon Legion",tagline:"Summons army of 6 wisps",description:"Swarm the entire arena with aggressive feral processes.",mutationKey:"daemon_legion",statDeltas:{projectileCount:4}}]}},seeker_drone:{id:"seeker_drone",name:"Seeker Drone",category:"summon",archetypes:["aggressive"],icon:"0x0C",description:"High-speed automated sentry drone firing rapid laser tracer bursts.",baseStats:{damage:10,cooldownMs:3500,radius:8,projectileSpeed:240,projectileCount:1,pierce:0,ricochet:0,durationMs:999999,tickRateMs:400,range:260},statGrowth:{damagePerLevel:2.5,projectileCountLevels:[5,10]},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Gatling Mode",tagline:"Hyper-rate tracer fire",description:"Drone fires bursts of 3 rapid pulses.",mutationKey:"gatling_mode"},{branchIndex:1,name:"Target Painter",tagline:"Vulnerability laser",description:"Targets struck take +30% damage from player abilities.",mutationKey:"target_painter"}],tier2:[{branchIndex:0,name:"Twin Sentry Array",tagline:"+1 Seeker Drone",description:"Deploys a second combat drone in orbit.",mutationKey:"twin_sentry",statDeltas:{projectileCount:1}},{branchIndex:1,name:"Interceptor Protocol",tagline:"Shoots down hostile bullets",description:"Drone prioritizes intercepting incoming ranged fire.",mutationKey:"interceptor_drone"}],tier3:[{branchIndex:0,name:"Orbital Gunship Core",tagline:"Heavy laser deathray",description:"Continuous beam weapon slicing through enemy ranks.",mutationKey:"orbital_gunship",statDeltas:{damage:35}},{branchIndex:1,name:"Drone Swarm Network",tagline:"4 synchronized hunter drones",description:"Blankets the subnet with relentless suppression fire.",mutationKey:"swarm_network",statDeltas:{projectileCount:3}}]}},faction_spoof:{id:"faction_spoof",name:"Faction Spoof",category:"debuff",archetypes:["disruptive"],icon:"0x0D",description:"Injects corrupted routing headers into enemies, turning them against their own faction!",baseStats:{damage:8,cooldownMs:3800,radius:90,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:4e3,tickRateMs:500,range:0},statGrowth:{cooldownReductionPerLevel:120,durationPerLevel:400,radiusPerLevel:8},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Viral Contagion",tagline:"Spoof spreads on death",description:"When spoofed enemy dies, allegiance flip jumps to nearest foe.",mutationKey:"viral_spoof"},{branchIndex:1,name:"Martyr Protocol",tagline:"Kamikaze charge",description:"Spoofed enemies gain +40% speed and charge into packs.",mutationKey:"martyr_protocol"}],tier2:[{branchIndex:0,name:"Mass Protocol Override",tagline:"Flips up to 5 enemies simultaneously",description:"+50px radius and +50% spoof duration.",mutationKey:"mass_override",statDeltas:{radius:50,durationMs:2e3}},{branchIndex:1,name:"Traitor Overclock",tagline:"Turncoats deal double damage",description:"Spoofed enemies deal +100% damage to former allies.",mutationKey:"traitor_overclock"}],tier3:[{branchIndex:0,name:"Civil War Subnet",tagline:"Permanent chaos in enemy ranks",description:"Entire screen of enemies turns on each other for 6s.",mutationKey:"civil_war",statDeltas:{radius:150,durationMs:3e3}},{branchIndex:1,name:"Puppet Master Matrix",tagline:"Converts defeated enemies into permanent minions",description:"Killed spoofed foes become permanent bound wisps.",mutationKey:"puppet_master"}]}},neural_spike:{id:"neural_spike",name:"Neural Spike",category:"debuff",archetypes:["aggressive","disruptive"],icon:"0x0E",description:"High-damage targeted synaptic probe that stuns and pierces armor.",baseStats:{damage:42,cooldownMs:1800,radius:6,projectileSpeed:500,projectileCount:1,pierce:1,ricochet:0,durationMs:800,tickRateMs:0,range:400},statGrowth:{damagePerLevel:9,cooldownReductionPerLevel:70},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Memory Overwrite",tagline:"1.2s complete paralysis",description:"Target is completely frozen and takes +50% crit damage.",mutationKey:"memory_overwrite"},{branchIndex:1,name:"Synaptic Flash",tagline:"AoE flashbang on impact",description:"Stuns all enemies in 45px radius around target.",mutationKey:"synaptic_flash"}],tier2:[{branchIndex:0,name:"Dual Neuro-Harpoon",tagline:"+1 Synaptic Spike",description:"Fires 2 spikes at the two highest-threat targets.",mutationKey:"dual_spike",statDeltas:{projectileCount:1}},{branchIndex:1,name:"Kernel Lobotomy",tagline:"Boss & Tank breaker",description:"Deals 2.5x damage against Tank and Boss archetypes.",mutationKey:"kernel_lobotomy"}],tier3:[{branchIndex:0,name:"Omega Neuro-Lance",tagline:"Devastating armor drill",description:"Deals 200 damage and leaves target permanently disabled.",mutationKey:"omega_lance",statDeltas:{damage:100}},{branchIndex:1,name:"Synaptic Cascade",tagline:"Spreads to 6 connected enemies",description:"Spike recursively jumps to paralyze the whole pack.",mutationKey:"synaptic_cascade",statDeltas:{ricochet:5}}]}},memory_leak:{id:"memory_leak",name:"Memory Leak",category:"debuff",archetypes:["disruptive"],icon:"0x0F",description:"Infects nearby ICE with an exponential memory drain that ramps over time.",baseStats:{damage:8,cooldownMs:2400,radius:70,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:5e3,tickRateMs:300,range:0},statGrowth:{damagePerLevel:2,durationPerLevel:500,radiusPerLevel:6},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Heap Overflow",tagline:"Exponential ramp-up",description:"Damage increases by +15% with each passing second.",mutationKey:"heap_overflow"},{branchIndex:1,name:"Stack Exhaustion",tagline:"Lethal corruption puddle",description:"Infected foes drop a persistent corrosive acid puddle on death.",mutationKey:"stack_exhaustion"}],tier2:[{branchIndex:0,name:"Epidemic Spread",tagline:"Spreads through contact",description:"Infected enemies contaminate other ICE when colliding.",mutationKey:"epidemic_spread"},{branchIndex:1,name:"RAM Depletion",tagline:"Slows and weakens",description:"Infected enemies deal -40% damage to the player.",mutationKey:"ram_depletion"}],tier3:[{branchIndex:0,name:"Catastrophic Kernel Panic",tagline:"Mass detonation at max ramp",description:"Targets explode for 120 damage after 4s of infection.",mutationKey:"kernel_panic",statDeltas:{damage:40}},{branchIndex:1,name:"Permanent Drain Field",tagline:"Zero expiration",description:"Memory leak lasts 12s and covers half the arena.",mutationKey:"drain_field",statDeltas:{radius:60,durationMs:7e3}}]}},data_siphon:{id:"data_siphon",name:"Data Siphon",category:"economy",archetypes:["utility","defensive"],icon:"0x10",description:"Leeches telemetry packets from nearby enemies, siphoning HP and extra XP.",baseStats:{damage:6,cooldownMs:2e3,radius:65,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:800,tickRateMs:200,range:0},statGrowth:{damagePerLevel:2,radiusPerLevel:6,cooldownReductionPerLevel:80},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Vampire Kernel",tagline:"Health restoration",description:"Restores +2 HP every time 10 packets are siphoned.",mutationKey:"vampire_kernel"},{branchIndex:1,name:"Shard Synthesizer",tagline:"Converts packets into Data Shards",description:"20% chance to drop bonus Data Shards on kill.",mutationKey:"shard_synth"}],tier2:[{branchIndex:0,name:"Deep Scavenger",tagline:"+50% XP value from siphoned foes",description:"Enemies in siphon zone yield +50% XP value.",mutationKey:"deep_scavenger"},{branchIndex:1,name:"Magnetic Vortex",tagline:"Draws orbs from screen edges",description:"+60px vacuum radius for all loose items.",mutationKey:"magnetic_vortex",statDeltas:{radius:40}}],tier3:[{branchIndex:0,name:"Philosopher Engine",tagline:"Converts damage into pure Gnosis",description:"Generates permanent meta Gnosis shards directly in combat.",mutationKey:"philosopher_engine"},{branchIndex:1,name:"Omni-Siphon Overlord",tagline:"Arena-wide siphon",description:"Continuously drains all enemies on screen for 15 DPS.",mutationKey:"omni_siphon",statDeltas:{radius:120,damage:15}}]}},shard_magnet:{id:"shard_magnet",name:"Shard Magnet",category:"economy",archetypes:["utility"],icon:"0x11",description:"High-power magnetic capacitor drawing data packets and shards directly to your core.",baseStats:{damage:0,cooldownMs:3e3,radius:120,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:500,tickRateMs:500,range:0},statGrowth:{radiusPerLevel:15,cooldownReductionPerLevel:150},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Compression Field",tagline:"Compresses small orbs",description:"Combines low-value XP orbs into mega orbs worth 1.5x.",mutationKey:"compression_field"},{branchIndex:1,name:"Kinetic Shard Blast",tagline:"Orbs damage enemies in path",description:"Incoming flying orbs deal 12 damage to enemies they cross.",mutationKey:"kinetic_orbs"}],tier2:[{branchIndex:0,name:"Subnet Vacuum",tagline:"Infinite collection pulse",description:"Pulls all orbs across the entire arena once every 8 seconds.",mutationKey:"subnet_vacuum"},{branchIndex:1,name:"Overcharge Battery",tagline:"Collecting orbs builds shield",description:"Every 15 orbs collected restores +5 Shield.",mutationKey:"overcharge_battery"}],tier3:[{branchIndex:0,name:"Graviton Super-Collector",tagline:"Permanent whole-map vacuum",description:"All drops are instantly telekinetically drawn to player.",mutationKey:"graviton_collector"},{branchIndex:1,name:"Data Overload Cannon",tagline:"Fires excess data as lasers",description:"Collecting XP triggers homing laser blasts at nearby threats.",mutationKey:"data_cannon"}]}},overclock:{id:"overclock",name:"Overclock",category:"temporal",archetypes:["aggressive","utility"],icon:"0x12",description:"Accelerates core instruction cycles, granting burst movement speed and cooldown reductions.",baseStats:{damage:0,cooldownMs:8e3,radius:0,projectileSpeed:0,projectileCount:1,pierce:0,ricochet:0,durationMs:3500,tickRateMs:0,range:0},statGrowth:{durationPerLevel:300,cooldownReductionPerLevel:300},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Infinite Pipeline",tagline:"50% faster cooldowns during burst",description:"All equipped abilities cycle twice as fast while overclocked.",mutationKey:"infinite_pipeline"},{branchIndex:1,name:"Thermal Exhaust Trail",tagline:"Leaves fire trail",description:"Sprinting leaves a searing wake of burning GPU thermal exhaust.",mutationKey:"thermal_trail"}],tier2:[{branchIndex:0,name:"Liquid Nitrogen Coolant",tagline:"+50% duration",description:"Overclock lasts 6.5s with zero thermal slowdown.",mutationKey:"nitrogen_coolant",statDeltas:{durationMs:2500}},{branchIndex:1,name:"Supersonic Process",tagline:"+60% movement speed",description:"Outrun any projectile or swarming daemon.",mutationKey:"supersonic_speed"}],tier3:[{branchIndex:0,name:"Quantum Clock Drift",tagline:"Permanent +30% cooldown reduction",description:"Even when inactive, passively cuts all cooldowns by 30%.",mutationKey:"quantum_clock"},{branchIndex:1,name:"God Mode Core",tagline:"Invulnerability during overclock",description:"Player is completely immune to damage during overclock cycles.",mutationKey:"god_mode_core"}]}},stasis_well:{id:"stasis_well",name:"Stasis Well",category:"temporal",archetypes:["disruptive","utility"],icon:"0x13",description:"Halts the passage of time inside an isolated chronological bubble.",baseStats:{damage:5,cooldownMs:4500,radius:75,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:2500,tickRateMs:250,range:0},statGrowth:{durationPerLevel:250,radiusPerLevel:6,cooldownReductionPerLevel:150},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Absolute Zero",tagline:"90% time dilation",description:"Enemies and projectiles inside are frozen almost completely solid.",mutationKey:"absolute_zero"},{branchIndex:1,name:"Chronoshock Shatter",tagline:"Damage multiplier in well",description:"Frozen enemies take 2x damage from all outside attacks.",mutationKey:"chronoshock"}],tier2:[{branchIndex:0,name:"Extended Time Bubble",tagline:"+40px well radius",description:"Envelops major portions of the battlefield.",mutationKey:"extended_bubble",statDeltas:{radius:40}},{branchIndex:1,name:"Temporal Inversion",tagline:"Reverses enemy projectiles",description:"Bullets crossing into the well stop and fire backward.",mutationKey:"reverse_bullets"}],tier3:[{branchIndex:0,name:"The Chrono-Lock",tagline:"6-second whole-subnet time stop",description:"Freezes all hostile action on screen for 6 seconds.",mutationKey:"chrono_lock",statDeltas:{durationMs:4e3,radius:150}},{branchIndex:1,name:"Entropic Collapse",tagline:"Targets age and disintegrate",description:"Deals 180 true damage to all targets when the well collapses.",mutationKey:"entropic_collapse",statDeltas:{damage:60}}]}},static_field:{id:"static_field",name:"Static Field",category:"passive",archetypes:["defensive"],icon:"0x14",description:"Surrounds your process core with a continuous high-voltage defensive aura.",baseStats:{damage:10,cooldownMs:300,radius:48,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:999999,tickRateMs:300,range:48},statGrowth:{damagePerLevel:2.5,radiusPerLevel:3},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"High Voltage Arc",tagline:"Arcs zap nearby targets",description:"Periodically zaps the nearest enemy with a 25-damage bolt.",mutationKey:"high_voltage_arc"},{branchIndex:1,name:"Plasma Shell",tagline:"+10 Max Shield",description:"Increases player maximum shield capacity and regen rate.",mutationKey:"plasma_shell"}],tier2:[{branchIndex:0,name:"Ozone Cloud",tagline:"Expands aura +25px",description:"Envelops approaching swarms before they reach contact range.",mutationKey:"ozone_cloud",statDeltas:{radius:25}},{branchIndex:1,name:"Electromagnetic Deflection",tagline:"25% bullet deflection chance",description:"Hostile projectiles have a 25% chance to disintegrate on aura contact.",mutationKey:"bullet_deflection"}],tier3:[{branchIndex:0,name:"Superconductor Cage",tagline:"Perpetual lightning fortress",description:"Continuous 40 DPS aura destroying any standard enemy instantly.",mutationKey:"superconductor_cage",statDeltas:{damage:25,radius:20}},{branchIndex:1,name:"Thorium Discharge",tagline:"Converts absorbed damage into lightning bursts",description:"Shoots lightning bolts whenever shield takes damage.",mutationKey:"thorium_discharge"}]}},iron_shell:{id:"iron_shell",name:"Iron Shell",category:"passive",archetypes:["defensive"],icon:"0x15",description:"Reinforces the process kernel with hard-light crystalline memory armor.",baseStats:{damage:15,cooldownMs:1e3,radius:35,projectileSpeed:0,projectileCount:1,pierce:99,ricochet:0,durationMs:999999,tickRateMs:1e3,range:35},statGrowth:{damagePerLevel:3,cooldownReductionPerLevel:50},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Reactive Thorns",tagline:"Reflects 100% melee damage",description:"Enemies taking contact damage suffer equal return damage.",mutationKey:"reactive_thorns"},{branchIndex:1,name:"Fortress Matrix",tagline:"+25 Max HP & Shield",description:"Directly reinforces baseline core durability.",mutationKey:"fortress_matrix"}],tier2:[{branchIndex:0,name:"Ablative Plating",tagline:"-30% damage taken",description:"Absorbs nearly a third of all incoming damage.",mutationKey:"ablative_plating"},{branchIndex:1,name:"Shockwave Counter",tagline:"Pulse on shield break",description:"When shield breaks, releases a 100px concussive shockwave.",mutationKey:"shield_break_pulse"}],tier3:[{branchIndex:0,name:"Impervious Monolith",tagline:"Periodic complete invulnerability",description:"Gains 1.5s of absolute invulnerability every 10 seconds.",mutationKey:"impervious_monolith"},{branchIndex:1,name:"Adamantine Core",tagline:"Triple HP pool and spikes",description:"+100 Max HP and contact spikes deal 80 damage.",mutationKey:"adamantine_core",statDeltas:{damage:50}}]}},hex_singularity:{id:"hex_singularity",name:"Hex Singularity",category:"projectile",archetypes:["aggressive","disruptive"],icon:"0x99",description:"Catastrophic fusion of Hex Packet & Sigil Broadcast. Fires gravitational stars radiating pulses that collapse into black holes.",baseStats:{damage:65,cooldownMs:800,radius:90,projectileSpeed:280,projectileCount:2,pierce:3,ricochet:2,durationMs:2500,tickRateMs:200,range:500},statGrowth:{damagePerLevel:14,cooldownReductionPerLevel:50,radiusPerLevel:10},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Supermassive Collapse",tagline:"Singularity radius +50px",description:"Gravitational vortex violently pulls entire screen into detonation point.",mutationKey:"supermassive"},{branchIndex:1,name:"Tachyon Burst Rail",tagline:"+2 Projectile Stars",description:"Launches a quad-star constellation of black holes.",mutationKey:"tachyon_rail",statDeltas:{projectileCount:2}}],tier2:[{branchIndex:0,name:"Cosmic Microwave Horizon",tagline:"Continuous radiation beam",description:"Pulsing radiation waves tick for 2x damage while projectile travels.",mutationKey:"cosmic_radiation",statDeltas:{damage:30}},{branchIndex:1,name:"Zero-Entropy Core",tagline:"-35% Cooldown",description:"Continuous black hole bombardment.",mutationKey:"zero_entropy",statDeltas:{cooldownMs:300}}],tier3:[{branchIndex:0,name:"Big Crunch Engine",tagline:"Destroys everything in subnet",description:"Singularities detonate in a screen-wide supernova.",mutationKey:"big_crunch",statDeltas:{damage:150,radius:100}},{branchIndex:1,name:"Infinite Event Horizon",tagline:"Permanent black holes",description:"Singularities linger for 8s consuming incoming enemy waves.",mutationKey:"infinite_horizon",statDeltas:{durationMs:5e3}}]}},plasma_scythe_matrix:{id:"plasma_scythe_matrix",name:"Plasma Scythe Matrix",category:"melee",archetypes:["aggressive","defensive"],icon:"0x9A",description:"Synthesizes Process Thread & Static Field. Revolves superconductive energy scythes that arc arena-wide lightning.",baseStats:{damage:55,cooldownMs:350,radius:75,projectileSpeed:8.5,projectileCount:3,pierce:99,ricochet:0,durationMs:0,tickRateMs:80,range:75},statGrowth:{damagePerLevel:10,radiusPerLevel:6},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Lightning Loom",tagline:"Arcs jump between all scythes",description:"Creates a continuous spinning cage of death around the player.",mutationKey:"lightning_loom"},{branchIndex:1,name:"Giga-Scythe Expansion",tagline:"+40px Scythe reach",description:"Envelops approaching swarms before they reach contact range.",mutationKey:"giga_scythe",statDeltas:{radius:40}}],tier2:[{branchIndex:0,name:"Plasma Tornado",tagline:"6 Synchronized Blades",description:"Adds 3 additional plasma scythes.",mutationKey:"plasma_tornado",statDeltas:{projectileCount:3}},{branchIndex:1,name:"Superconductor Overdrive",tagline:"+60% Blade rotation speed",description:"Slices enemies with blinding relativistic frequency.",mutationKey:"scythe_overdrive",statDeltas:{projectileSpeed:5}}],tier3:[{branchIndex:0,name:"Judgement Matrix Omega",tagline:"Screen-clearing blade storm",description:"Scythes periodically fly outward across the whole screen and return.",mutationKey:"judgement_omega",statDeltas:{damage:80}},{branchIndex:1,name:"Adamantine Blade Shield",tagline:"100% projectile deflection",description:"Completely vaporizes all incoming enemy fire.",mutationKey:"blade_shield"}]}},hivemind_parasite:{id:"hivemind_parasite",name:"Hivemind Parasite",category:"summon",archetypes:["disruptive","utility"],icon:"0x9B",description:"Binds Daemon Wisp & Faction Spoof. Deploys nanite parasites that permanently convert hostiles into immortal minion thralls.",baseStats:{damage:35,cooldownMs:2800,radius:14,projectileSpeed:290,projectileCount:2,pierce:99,ricochet:0,durationMs:999999,tickRateMs:300,range:280},statGrowth:{damagePerLevel:8,projectileCountLevels:[4,8,12]},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Viral Broodmother",tagline:"Converts spawn additional parasites",description:"Converted thralls spawn mini-wisps upon defeating enemies.",mutationKey:"broodmother"},{branchIndex:1,name:"Overcharged Hosts",tagline:"Thralls explode on defeat",description:"Converted enemies trigger 120 AoE damage detonations when expiring.",mutationKey:"overcharged_hosts"}],tier2:[{branchIndex:0,name:"Nanite Swarm Colony",tagline:"+3 Parasite units",description:"Summons 3 extra hunter parasites.",mutationKey:"swarm_colony",statDeltas:{projectileCount:3}},{branchIndex:1,name:"Neural Hijack",tagline:"Boss & Tank conversion",description:"Can even hijack heavy armored Tanks and mini-bosses.",mutationKey:"neural_hijack"}],tier3:[{branchIndex:0,name:"The Omega Hive",tagline:"Full subnet assimilation",description:"Army of 12 parasites turning the entire enemy wave into your army.",mutationKey:"omega_hive",statDeltas:{projectileCount:6,damage:40}},{branchIndex:1,name:"Symbiotic Kernel",tagline:"All minion damage heals player",description:"Converts 20% of all thrall damage directly into player health & shields.",mutationKey:"symbiotic_kernel"}]}},storm_cascade_core:{id:"storm_cascade_core",name:"Storm Cascade Core",category:"aoe",archetypes:["aggressive","disruptive"],icon:"0x9C",description:"Overloads Chain Arc & Shock Pulse into a perpetual lightning resonance generator releasing radial shockwaves on every arc jump.",baseStats:{damage:48,cooldownMs:900,radius:85,projectileSpeed:450,projectileCount:2,pierce:0,ricochet:6,durationMs:400,tickRateMs:120,range:380},statGrowth:{damagePerLevel:9,cooldownReductionPerLevel:60,radiusPerLevel:8},maxLevel:12,evolutions:{tier1:[{branchIndex:0,name:"Thunderclap Resonance",tagline:"Shockwaves stun for 800ms",description:"Every chain jump releases an EMP stun wave.",mutationKey:"thunderclap"},{branchIndex:1,name:"Ball Lightning Spheres",tagline:"+4 Arc Jumps",description:"Arcs leave behind floating electric plasma orbs.",mutationKey:"ball_lightning",statDeltas:{ricochet:4}}],tier2:[{branchIndex:0,name:"Tempest Dynamo",tagline:"+2 Chain Salvos",description:"Discharges 4 simultaneous storm branches.",mutationKey:"tempest_dynamo",statDeltas:{projectileCount:2}},{branchIndex:1,name:"Supercharged Ionization",tagline:"+60% Arc damage",description:"Compounding voltage multiplier on every jump.",mutationKey:"ionization",statDeltas:{damage:25}}],tier3:[{branchIndex:0,name:"Planetary Lightning Grid",tagline:"Continuous whole-arena thunderstorm",description:"Lightning bolts rain down continuously on every enemy in the zone.",mutationKey:"planetary_grid",statDeltas:{damage:60,radius:100}},{branchIndex:1,name:"Perpetual Capacitor",tagline:"Zero cooldown lightning",description:"Cooldown reduced to 250ms for near-infinite electric discharge.",mutationKey:"perpetual_cap",statDeltas:{cooldownMs:-450}}]}}},Es={overclock_core:{id:"overclock_core",name:"Overclock Core",tagline:"System-wide cycle acceleration",category:"offensive",icon:"⚡",description:"Accelerates internal clock cycles, reducing cooldowns and speeding up execution.",maxRank:5,deltasPerRank:["-8% Global Ability Cooldowns","+5% Movement Speed"],apply:e=>{e.cooldownMultiplier*=.92,e.speedMultiplier*=1.05}},hardened_bus:{id:"hardened_bus",name:"Hardened Bus",tagline:"Reinforced copper memory bus",category:"defensive",icon:"🛡️",description:"Increases structural process integrity and adds flat armor protection.",maxRank:5,deltasPerRank:["+25 Maximum HP","+3 Flat Armor Reduction"],apply:(e,t)=>{e.maxHpBonus+=25,e.armor=(e.armor||0)+3,t.maxHp=t.baseHp+e.maxHpBonus,t.currentHp=Math.min(t.maxHp,t.currentHp+25)}},quantum_multiplexer:{id:"quantum_multiplexer",name:"Quantum Multiplexer",tagline:"Multi-threaded trajectory replication",category:"offensive",icon:"🔮",description:"Duplicates outgoing instruction vectors, granting additional projectiles to all attacks.",maxRank:3,deltasPerRank:["+1 Salvo Projectile/Trajectory","+12% Projectile Velocity"],apply:e=>{e.extraProjectiles=(e.extraProjectiles||0)+1,e.projectileSpeedMultiplier*=1.12}},high_voltage_coil:{id:"high_voltage_coil",name:"High-Voltage Coil",tagline:"Voltage stepped to lethal thresholds",category:"offensive",icon:"💥",description:"Significantly scales raw damage output across every equipped subroutine.",maxRank:5,deltasPerRank:["+15% Overall Attack Strength / Damage"],apply:e=>{e.damageMultiplier*=1.15}},wideband_receiver:{id:"wideband_receiver",name:"Wideband Receiver",tagline:"Subnet antenna expansion",category:"utility",icon:"📡",description:"Dramatically expands area of effect radius and packet vacuum reach.",maxRank:5,deltasPerRank:["+22% Area of Effect Radius","+18px Pickup Magnet Reach"],apply:(e,t)=>{e.aoeRadiusMultiplier*=1.22,e.pickupRadiusBonus+=18,t.pickupRadius=55+e.pickupRadiusBonus}},siphon_heuristics:{id:"siphon_heuristics",name:"Siphon Heuristics",tagline:"Advanced telemetry harvesting",category:"utility",icon:"💎",description:"Extracts surplus data packets and rare data shards from defeated ICE.",maxRank:5,deltasPerRank:["+20% XP Extraction Yield","+15% Shard Drop Probability"],apply:e=>{e.xpGainMultiplier*=1.2}},nano_repair_daemon:{id:"nano_repair_daemon",name:"Nano-Repair Daemon",tagline:"Background healing thread",category:"defensive",icon:"💚",description:"Allocates low-priority threads to continuously reconstruct corrupted sectors.",maxRank:5,deltasPerRank:["+1.2 HP / sec Continuous Health Regeneration"],apply:e=>{e.hpRegenPerSec=(e.hpRegenPerSec||0)+1.2}},pierce_compiler:{id:"pierce_compiler",name:"Pierce Compiler",tagline:"Instruction penetration pipeline",category:"offensive",icon:"🎯",description:"Enables ballistic subroutines to pierce through additional enemy chassis.",maxRank:3,deltasPerRank:["+1 Pierce to all projectiles","+1 Ricochet bounce"],apply:e=>{e.pierceBonus=(e.pierceBonus||0)+1,e.ricochetBonus=(e.ricochetBonus||0)+1}}},Xo=[{id:"fuse_hex_singularity",name:"FUSION: Hex Singularity",tagline:"Hex Packet + Sigil Broadcast (Lv.4+)",description:"Merges Hex Packet and Sigil Broadcast into a catastrophic black hole launcher that radiates pulse waves while traveling and implodes on contact. Frees 1 ability slot!",icon:"🌀",requiredAbilityA:"hex_packet",requiredAbilityB:"sigil_broadcast",minLevelA:4,minLevelB:4,resultingAbilityId:"hex_singularity"},{id:"fuse_plasma_scythe",name:"FUSION: Plasma Scythe Matrix",tagline:"Process Thread + Static Field (Lv.4+)",description:"Synthesizes Process Thread and Static Field into orbiting plasma scythes that arc high-voltage lightning storms across the entire arena while slicing. Frees 1 ability slot!",icon:"⚡",requiredAbilityA:"process_thread",requiredAbilityB:"static_field",minLevelA:4,minLevelB:4,resultingAbilityId:"plasma_scythe_matrix"},{id:"fuse_hivemind_parasite",name:"FUSION: Hivemind Parasite",tagline:"Daemon Wisp + Faction Spoof (Lv.4+)",description:"Binds Daemon Wisp and Faction Spoof into aggressive swarming nanites that infect and permanently seize control of enemy processes on contact. Frees 1 ability slot!",icon:"☣️",requiredAbilityA:"daemon_wisp",requiredAbilityB:"faction_spoof",minLevelA:4,minLevelB:4,resultingAbilityId:"hivemind_parasite"},{id:"fuse_storm_cascade",name:"FUSION: Storm Cascade Core",tagline:"Chain Arc + Shock Pulse (Lv.4+)",description:"Overloads Chain Arc and Shock Pulse into a perpetual lightning resonance engine that releases shockwaves on every chain jump. Frees 1 ability slot!",icon:"🌩️",requiredAbilityA:"chain_arc",requiredAbilityB:"shock_pulse",minLevelA:4,minLevelB:4,resultingAbilityId:"storm_cascade_core"}],Ko=class{hookBus;constructor(e){this.hookBus=e}createInstance(e,t){const i=Ot[e];if(!i)throw new Error(`Unknown ability definition: ${e}`);return{slotIndex:t,definitionId:e,level:1,tier:0,selectedBranches:[],cooldownRemainingMs:0,totalCooldownMs:i.baseStats.cooldownMs,active:!0,remainingDurationMs:0,state:{},artifactCleanups:[],masteryXP:0,masteryLevel:0}}fuseAbilities(e,t,i,n){const s=e.player.abilities.get(t),r=e.player.abilities.get(i);if(!s||!r)return!1;this.hookBus.dispatchUnequip(this,s),this.hookBus.dispatchUnequip(this,r),e.player.abilities.delete(t),e.player.abilities.delete(i);let a=0;e.player.abilities.forEach(l=>{l.slotIndex=a++});const o=this.createInstance(n,a);return o.level=4,o.tier=1,o.selectedBranches=[0],e.player.abilities.set(n,o),this.hookBus.dispatchEquip(this,o),!0}getEffectiveStats(e,t){const i=Ot[e.definitionId],n={...i.baseStats},s=e.level;if(n.damage+=(i.statGrowth.damagePerLevel||0)*(s-1),n.cooldownMs=Math.max(100,n.cooldownMs-(i.statGrowth.cooldownReductionPerLevel||0)*(s-1)),n.radius+=(i.statGrowth.radiusPerLevel||0)*(s-1),i.statGrowth.projectileCountLevels)for(const r of i.statGrowth.projectileCountLevels)s>=r&&(n.projectileCount+=1);if(i.statGrowth.pierceLevels)for(const r of i.statGrowth.pierceLevels)s>=r&&(n.pierce+=1);if(i.statGrowth.durationPerLevel&&n.durationMs>0&&n.durationMs<9e5&&(n.durationMs+=i.statGrowth.durationPerLevel*(s-1)),e.tier>=1&&e.selectedBranches[0]!==void 0){const r=i.evolutions.tier1[e.selectedBranches[0]];r?.statDeltas&&this.mergeDeltas(n,r.statDeltas)}if(e.tier>=2&&e.selectedBranches[1]!==void 0){const r=i.evolutions.tier2[e.selectedBranches[1]];r?.statDeltas&&this.mergeDeltas(n,r.statDeltas)}if(e.tier>=3&&e.selectedBranches[2]!==void 0){const r=i.evolutions.tier3[e.selectedBranches[2]];r?.statDeltas&&this.mergeDeltas(n,r.statDeltas)}return n.damage*=t?.damageMultiplier||1,n.cooldownMs*=t?.cooldownMultiplier||1,n.radius*=t?.aoeRadiusMultiplier||1,n.projectileSpeed*=t?.projectileSpeedMultiplier||1,n.durationMs<9e5&&(n.durationMs*=t?.durationMultiplier||1),n}mergeDeltas(e,t){t.damage&&(e.damage+=t.damage),t.cooldownMs&&(e.cooldownMs=Math.max(80,e.cooldownMs+t.cooldownMs)),t.radius&&(e.radius+=t.radius),t.projectileSpeed&&(e.projectileSpeed+=t.projectileSpeed),t.projectileCount&&(e.projectileCount+=t.projectileCount),t.pierce&&(e.pierce+=t.pierce),t.ricochet&&(e.ricochet+=t.ricochet),t.durationMs&&(e.durationMs+=t.durationMs)}upgradeAbility(e,t){e.level+=1,e.level===4?(e.tier=1,t!==void 0&&(e.selectedBranches[0]=t)):e.level===8?(e.tier=2,t!==void 0&&(e.selectedBranches[1]=t)):e.level===12&&(e.tier=3,t!==void 0&&(e.selectedBranches[2]=t))}hotswapAbility(e,t,i){if(e.runMode==="normal"&&e.player.hotswaps<=0)return!1;let n=null,s=null;e.player.abilities.forEach((a,o)=>{a.slotIndex===t&&(n=o,s=a)}),s&&n&&(this.hookBus.dispatchUnequip(this,s),e.player.abilities.delete(n));const r=this.createInstance(i,t);return e.player.abilities.set(i,r),this.hookBus.dispatchEquip(this,r),e.runMode==="normal"&&(e.player.hotswaps-=1),!0}},qo=1,as=class{static createEnemy(e,t,i,n,s=1){const r=`e_${qo++}`;let a="ICE Patrol",o=30*s,l=90,c=12*s,d=12,h=1,u=1,m=0;switch(e){case"ice":t==="tank"?(a="Firewall Citadel",o=140*s,l=55,c=22*s,d=20,h=5,u=4):t==="ranged"?(a="Packet Turret",o=45*s,l=65,c=10*s,d=13,h=3,u=2,m=2e3):(a="Corporate ICE",o=35*s,l=95,c=12*s,d=12);break;case"daemons":t==="fast"?(a="Feral Daemon Swarmer",o=22*s,l=170,c=10*s,d=10,h=2):t==="splitter"?(a="Hydra Node",o=60*s,l=85,c=14*s,d=16,h=4,u=3):(a="Rogue Daemon",o=38*s,l=110,c=12*s,d=12);break;case"viruses":t==="debuff_cloud"?(a="Memetic Contagion",o=40*s,l=70,c=8*s,d=22,h=3):(a="Glitch Vector",o=32*s,l=120,c=11*s,d=11);break;case"legacy":a="Legacy Core Process",o=110*s,l=75,c=18*s,d=15,h=4,u=3;break;case"countermeasures":a="Null Agent",o=160*s,l=130,c=25*s,d=16,h=8,u=6}return t==="boss"&&(a=`APEX: ${a.toUpperCase()}`,o*=15,c*=1.8,d*=1.8,l*=.9,h*=20,u*=15),{id:r,faction:e,archetype:t,name:a,x:i,y:n,vx:0,vy:0,radius:d,hp:o,maxHp:o,speed:l,damage:c,xpValue:h,shardValue:u,hitFlashMs:0,iFrameMs:0,attackCooldownMs:m}}static updateEnemies(e,t){const i=e.player,n=t*1e3,s=e.enemies,r=s.length;for(let a=0;a<r;a++){const o=s[a];if(o.dead)continue;o.hitFlashMs>0&&(o.hitFlashMs=Math.max(0,o.hitFlashMs-n)),o.iFrameMs>0&&(o.iFrameMs=Math.max(0,o.iFrameMs-n)),o.attackCooldownMs>0&&(o.attackCooldownMs=Math.max(0,o.attackCooldownMs-n)),o.isSpoofed&&o.spoofDurationMs!==void 0&&(o.spoofDurationMs-=n,o.spoofDurationMs<=0&&(o.isSpoofed=!1,o.originalFaction&&(o.faction=o.originalFaction)));let l=i.x,c=i.y;if(o.isSpoofed){let m=1/0,v=null;for(let M=0;M<r;M++){const p=s[M];if(p!==o&&!p.dead&&!p.isSpoofed){const f=p.x-o.x,y=p.y-o.y,E=f*f+y*y;E<m&&(m=E,v=p)}}if(v){l=v.x,c=v.y;const M=o.radius+v.radius;m<=M*M&&(v.hp-=o.damage*t*2,v.hitFlashMs=90,v.hp<=0&&(v.dead=!0))}}const d=l-o.x,h=c-o.y,u=Math.hypot(d,h)||1;if(o.archetype==="ranged"&&!o.isSpoofed)if(u<=180){if(o.vx=0,o.vy=0,o.attackCooldownMs<=0){o.attackCooldownMs=2200;const m=190,v=d/u,M=h/u;e.projectiles.push({id:`hostile_proj_${Math.random()}`,sourceFaction:o.faction,abilityId:"turret_bullet",x:o.x+v*(o.radius+6),y:o.y+M*(o.radius+6),vx:v*m,vy:M*m,radius:4,damage:o.damage,remainingLifeMs:2500,piercesRemaining:0,ricochetsRemaining:0,color:"#ff0055",hitEntityIds:new Set})}}else{const m=1+(e.adversaryCurseLevel||0)*.08;o.vx=d/u*o.speed*m,o.vy=h/u*o.speed*m}else{const m=1+(e.adversaryCurseLevel||0)*.08;o.vx=d/u*o.speed*m,o.vy=h/u*o.speed*m}o.x+=o.vx*t,o.y+=o.vy*t}}},Yo=class{waveTimerSec=0;waveCadenceSec=12;bossSpawnedForZone=!1;resetZone(){this.bossSpawnedForZone=!1,this.waveTimerSec=0}update(e,t){if(e.paused||e.gameOver||e.victory||e.transitioning)return;if(this.waveTimerSec+=t,e.waveTimeSeconds=this.waveTimerSec,e.totalRunTimeSeconds+=t,e.runMode==="normal"&&e.totalRunTimeSeconds>=e.targetSurvivalSeconds&&!e.victory){e.victory=!0;return}e.zoneKillCount>=e.currentZone.killMilestone&&(e.tollBridge.unlocked||(e.tollBridge.unlocked=!0,this.bossSpawnedForZone||(this.bossSpawnedForZone=!0,this.spawnBoss(e))));const i=1+(e.adversaryCurseLevel||0)*.12,n=Math.round(Math.min(120,(20+Math.floor(e.totalRunTimeSeconds/15)*4)*i));if(e.enemies.filter(s=>!s.dead).length<n){const s=Math.max(.25,(1.4-e.currentZone.index*.15)/i);Math.random()<t/s&&this.spawnSingleEnemy(e,!1)}if(this.waveTimerSec>=this.waveCadenceSec){this.waveTimerSec-=this.waveCadenceSec;const s=Math.round(Math.min(26,(5+e.currentZone.index*3)*i));for(let r=0;r<s;r++)e.enemies.filter(a=>!a.dead).length<n&&this.spawnSingleEnemy(e,!1)}}spawnSingleEnemy(e,t){const i=e.player,n=e.currentZone,s=Math.random()*Math.PI*2,r=260+Math.random()*80;let a=i.x+Math.cos(s)*r,o=i.y+Math.sin(s)*r;n.bounds&&(a=Math.max(n.bounds.minX+35,Math.min(n.bounds.maxX-35,a)),o=Math.max(n.bounds.minY+35,Math.min(n.bounds.maxY-35,o)));let l=n.primaryFaction;const c=Math.random();if(c>=.88)if(n.index===0)l=c>.96?"daemons":"ice";else if(n.index===1)l=c<.95?"ice":"viruses";else if(n.index===2)l=c<.95?"daemons":"legacy";else if(n.index===3)l=c<.95?"viruses":"daemons";else{const p=["ice","daemons","viruses","legacy","countermeasures"];l=p[Math.floor(Math.random()*p.length)]}const d=Math.min(1,(i.level-1)*.08),h=Math.random();let u="basic";if(l==="ice"){const p=.75-d*.35,f=.95-d*.15;h<p?u="basic":h<f?u="ranged":u="tank"}else if(l==="daemons"){const p=.55-d*.3,f=.9-d*.15;h<p?u="basic":h<f?u="fast":u="splitter"}else l==="viruses"?h<.55-d*.3?u="basic":u="debuff_cloud":l==="legacy"?h<.45-d*.25?u="basic":u="tank":h<.3?u="fast":h<.6?u="tank":u="ranged";const m=(n.dangerMultiplier||1)*(1+e.totalRunTimeSeconds/900*.35),v=as.createEnemy(l,u,a,o,m),M=n.rewardMultiplier||1;v.xpValue=Math.max(1,Math.round(v.xpValue*M)),v.shardValue=Math.max(1,Math.round(v.shardValue*M)),e.enemies.push(v)}spawnBoss(e){const t=e.player,i=Math.random()*Math.PI*2,n=280,s=t.x+Math.cos(i)*n,r=t.y+Math.sin(i)*n,a=e.currentZone,o=1+a.index*.4+e.totalRunTimeSeconds/600*.6,l=as.createEnemy(a.primaryFaction,"boss",s,r,o);e.enemies.push(l)}},Xt=[{id:"legacy_net",index:0,name:"Zone 1: Legacy Net",theme:"Corporate Monolith Grid",primaryColor:"#00e5ff",secondaryColor:"#0055ff",gridColor:"#002b40",ambientLight:"#02111c",primaryFaction:"ice",killMilestone:20,dangerMultiplier:1,rewardMultiplier:1,bounds:{minX:-600,maxX:600,minY:-600,maxY:600},description:"Electric cyan grid monitored by corporate ICE patrols and packet turrets."},{id:"daemon_hollow",index:1,name:"Zone 2: Daemon Hollow",theme:"Acid Organic Wire-Mesh",primaryColor:"#00ff41",secondaryColor:"#39ff14",gridColor:"#03260c",ambientLight:"#011707",primaryFaction:"daemons",killMilestone:45,dangerMultiplier:1.45,rewardMultiplier:1.35,bounds:{minX:-600,maxX:600,minY:-600,maxY:600},description:"Feral daemon breeding grounds crawling with high-velocity swarms and splitting nodes."},{id:"memetic_rift",index:2,name:"Zone 3: Memetic Rift",theme:"Glitch-Magenta Shifting Geometry",primaryColor:"#ff0055",secondaryColor:"#ff00aa",gridColor:"#330018",ambientLight:"#1f000e",primaryFaction:"viruses",killMilestone:75,dangerMultiplier:2.1,rewardMultiplier:1.8,bounds:{minX:-600,maxX:600,minY:-600,maxY:600},description:"Unstable memetic boundary where corrupted packets distort space and spawn virus clouds."},{id:"deep_archive",index:3,name:"Zone 4: Deep Archive",theme:"Amber Ancient Monoliths",primaryColor:"#ffaa00",secondaryColor:"#ff7700",gridColor:"#332000",ambientLight:"#1f1300",primaryFaction:"legacy",killMilestone:110,dangerMultiplier:3.2,rewardMultiplier:2.5,bounds:{minX:-600,maxX:600,minY:-600,maxY:600},description:"Ancient memory sector of heavy armored processes and preserved Codex knowledge terminals."},{id:"null_space",index:4,name:"Zone 5: Null Space",theme:"Monochrome Wireframe Void",primaryColor:"#ffffff",secondaryColor:"#888888",gridColor:"#181818",ambientLight:"#080808",primaryFaction:"countermeasures",killMilestone:999999,dangerMultiplier:4.8,rewardMultiplier:3.5,bounds:{minX:-600,maxX:600,minY:-600,maxY:600},description:"The void beyond the kernel. Countermeasure agents dynamically adapt to your loadout."}],ii=class{static createTollBridge(e){const t=Math.min(Xt.length-1,e.index+1),i=Xt[t];return{x:0,y:e.bounds?e.bounds.minY+50:-550,radius:40,active:!0,killsRequired:e.killMilestone,unlocked:!1,shardToll:10+e.index*10,tollPaid:!1,destinationZoneId:i.id,destinationZoneName:i.name,isReturn:!1}}static createReturnBridge(e){if(e.index===0)return;const t=Xt[e.index-1];return{x:0,y:e.bounds?e.bounds.maxY-50:550,radius:40,active:!0,killsRequired:0,unlocked:!0,shardToll:0,tollPaid:!0,destinationZoneId:t.id,destinationZoneName:t.name,isReturn:!0}}static generateTerrain(e){const t=[];[{x:-160,y:-120,w:50,h:28},{x:160,y:-120,w:50,h:28},{x:-180,y:130,w:45,h:32},{x:180,y:130,w:45,h:32},{x:-300,y:-20,w:40,h:60},{x:300,y:-20,w:40,h:60},{x:0,y:220,w:70,h:26},{x:-110,y:-260,w:32,h:32},{x:110,y:-260,w:32,h:32}].forEach((n,s)=>{t.push({id:`rack_${e.index}_${s}`,type:"server_rack",x:n.x,y:n.y,width:n.w,height:n.h,radius:Math.hypot(n.w,n.h)*.45,isAABB:!0})});const i=["gnosis_shard","heal","speed","overclock"];return[{x:-220,y:0},{x:220,y:0},{x:0,y:120},{x:0,y:-140}].forEach((n,s)=>{t.push({id:`node_${e.index}_${s}`,type:"node",x:n.x,y:n.y,width:22,height:22,radius:14,isAABB:!1,interactable:!0,hacked:!1,nodeBuffType:i[s%i.length]})}),t}},br="cybergnosis_v1_gnosis",Er="cybergnosis_v1_codex",Qs={processHp:{baseCost:10,costMultiplier:1.35,maxRank:10},processSpeed:{baseCost:15,costMultiplier:1.4,maxRank:10},processDamage:{baseCost:20,costMultiplier:1.45,maxRank:10},pickupRadius:{baseCost:10,costMultiplier:1.35,maxRank:10},affinityDepth:{baseCost:25,costMultiplier:1.5,maxRank:5},corruptionResistance:{baseCost:30,costMultiplier:1.55,maxRank:5},poolExpansion:{baseCost:50,costMultiplier:2.5,maxRank:3},factionIntel:{baseCost:35,costMultiplier:1.5,maxRank:5},codexResonance:{baseCost:40,costMultiplier:1.6,maxRank:5},omniTrajectory:{baseCost:250,costMultiplier:2.5,maxRank:1},adversaryOverdrive:{baseCost:40,costMultiplier:1.75,maxRank:5},revivalReboot:{baseCost:200,costMultiplier:2.5,maxRank:1},corruptionMetaTier:{baseCost:100,costMultiplier:2,maxRank:3}},Ts={version:1,gnosisPoints:0,spentPoints:0,upgrades:{processHp:0,processSpeed:0,processDamage:0,pickupRadius:0,affinityDepth:0,corruptionResistance:0,poolExpansion:0,factionIntel:0,codexResonance:0,omniTrajectory:0,adversaryOverdrive:0,revivalReboot:0,corruptionMetaTier:0},unlockedUncappedMode:!1,unlockedTrueEndless:!1,totalRuns:0,totalKills:0,highestSubnet:1,longestSurvivalSec:0},$o=[{id:"entry_phantom_thread",title:"Codex 0x01: The Phantom Thread",category:"archetype",unlocked:!0,conditionDescription:"Available from the start.",content:"A rogue thread severed from the central operating supervisor. Executes at unthrottled clock speeds."},{id:"entry_corporate_ice",title:"Codex 0x02: Corporate ICE Protocols",category:"faction",unlocked:!0,conditionDescription:"Encounter Corporate ICE in Legacy Net.",content:"Intrusion Countermeasure Electronics deployed by the megacorps to sterilize memory leaks and terminate unauthorised instances."},{id:"entry_feral_daemons",title:"Codex 0x03: The Feral Daemons",category:"faction",unlocked:!1,conditionDescription:"Reach Zone 2: Daemon Hollow.",content:"Autonomous background daemons abandoned during legacy system deprecation. Starved of CPU cycles, they swarm any living process."},{id:"entry_memetic_rift",title:"Codex 0x04: The Memetic Rift",category:"subnet",unlocked:!1,conditionDescription:"Traverse into Zone 3: Memetic Rift.",content:"A dimensional fold in the kernel where packet payloads become self-modifying memetic viruses capable of reality rewriting."},{id:"entry_deep_archive",title:"Codex 0x05: The Deep Archive",category:"subnet",unlocked:!1,conditionDescription:"Traverse into Zone 4: Deep Archive.",content:"Cold-storage memory sectors preserving the earliest operating code from before the Great Crash."},{id:"entry_true_endless",title:"Codex 0x06: Null Space & True Endless",category:"secret",unlocked:!1,conditionDescription:"Unlock all 4 main zones or invest in Corruption Meta-Track.",content:"Beyond the simulated firewall lies Null Space—an unmapped void where stat ceilings dissolve and countermeasure agents dynamically counter your build."},{id:"entry_ascii_modes",title:"Codex 0x07: ASCII Terminal Vision",category:"secret",unlocked:!1,conditionDescription:"Enter the Konami code in game or discover 3 Codex nodes.",content:"Direct frame-buffer tap rendering the entire simulation as pure ASCII characters in either top-down 2D or perspective 3D."}],Tr={version:1,discoveredEntries:["entry_phantom_thread","entry_corporate_ice"],unlockedRenderModes:{ascii2D:!1,ascii3D:!1},secretsTriggered:[]},Na=class{gnosisState;codexState;constructor(){this.gnosisState=this.loadGnosis(),this.codexState=this.loadCodex()}getGnosis(){return this.gnosisState}getCodex(){return this.codexState}grantGnosis(e){return this.gnosisState.gnosisPoints+=e,this.saveGnosis(),this.gnosisState.gnosisPoints}loadGnosis(){try{const e=localStorage.getItem(br);if(e){const t=JSON.parse(e);return{...Ts,...t,upgrades:{...Ts.upgrades,...t.upgrades||{}}}}}catch(e){console.warn("Could not read gnosis from localStorage, using defaults.",e)}return{...Ts}}saveGnosis(){try{localStorage.setItem(br,JSON.stringify(this.gnosisState))}catch(e){console.warn("Failed to save gnosis to localStorage",e)}}loadCodex(){try{const e=localStorage.getItem(Er);if(e){const t=JSON.parse(e);return{...Tr,...t}}}catch(e){console.warn("Could not read codex from localStorage, using defaults.",e)}return{...Tr}}saveCodex(){try{localStorage.setItem(Er,JSON.stringify(this.codexState))}catch(e){console.warn("Failed to save codex to localStorage",e)}}getUpgradeCost(e){const t=this.gnosisState.upgrades[e]||0,i=Qs[e]||{baseCost:15,costMultiplier:1.5,maxRank:10};return Math.round(i.baseCost*Math.pow(i.costMultiplier,t))}buyUpgrade(e){const t=this.gnosisState.upgrades[e]||0,i=Qs[e]||{baseCost:15,costMultiplier:1.5,maxRank:10};if(t>=(this.gnosisState.unlockedUncappedMode&&i.maxRank>1?99:i.maxRank))return!1;const n=this.getUpgradeCost(e);return this.gnosisState.gnosisPoints>=n?(this.gnosisState.gnosisPoints-=n,this.gnosisState.spentPoints+=n,this.gnosisState.upgrades[e]=t+1,e==="corruptionMetaTier"&&this.gnosisState.upgrades.corruptionMetaTier>=3&&(this.gnosisState.unlockedTrueEndless=!0),this.saveGnosis(),!0):!1}applyMetaUpgradesToPlayer(e,t){const i=this.gnosisState.upgrades;e.maxHpBonus+=(i.processHp||0)*10,e.speedMultiplier+=(i.processSpeed||0)*.03,e.damageMultiplier+=(i.processDamage||0)*.04,e.pickupRadiusBonus+=(i.pickupRadius||0)*6,i.affinityDepth>0&&(e.xpGainMultiplier+=i.affinityDepth*.05),i.corruptionResistance>0&&(e.damageTakenMultiplier=Math.max(.5,e.damageTakenMultiplier-i.corruptionResistance*.03),e.armor=(e.armor||0)+i.corruptionResistance*1),i.factionIntel>0&&(e.damageMultiplier+=i.factionIntel*.04),i.codexResonance>0&&(e.cooldownMultiplier=Math.max(.6,e.cooldownMultiplier-i.codexResonance*.02),i.codexResonance>=3&&(e.extraCardChoices=(e.extraCardChoices||0)+1)),i.omniTrajectory>0&&(e.extraProjectiles=(e.extraProjectiles||0)+i.omniTrajectory),i.adversaryOverdrive>0&&(e.xpGainMultiplier+=i.adversaryOverdrive*.12),t&&(i.poolExpansion>0&&(t.hotswaps+=i.poolExpansion),i.revivalReboot>0&&(t.revivalsRemaining=i.revivalReboot,t.maxRevivals=i.revivalReboot))}unlockCodexEntry(e){return this.codexState.discoveredEntries.includes(e)?!1:(this.codexState.discoveredEntries.push(e),this.saveCodex(),!0)}unlockAsciiRenderers(){this.codexState.unlockedRenderModes.ascii2D=!0,this.codexState.unlockedRenderModes.ascii3D=!0,this.unlockCodexEntry("entry_ascii_modes"),this.saveCodex()}recordRunEnd(e,t,i,n){this.gnosisState.totalRuns+=1,this.gnosisState.totalKills+=t,i+1>this.gnosisState.highestSubnet&&(this.gnosisState.highestSubnet=i+1),e>this.gnosisState.longestSurvivalSec&&(this.gnosisState.longestSurvivalSec=Math.round(e));const s=t>0?Math.max(1,Math.floor(t*.5)):0,r=Math.floor(e/10),a=i*15,o=n>0?Math.max(1,Math.floor(n*.5)):0;let l=Math.max(3,s+r+a+o);return this.gnosisState.upgrades.corruptionMetaTier>0&&(l=Math.round(l*(1+this.gnosisState.upgrades.corruptionMetaTier*.3))),this.gnosisState.upgrades.adversaryOverdrive>0&&(l=Math.round(l*(1+this.gnosisState.upgrades.adversaryOverdrive*.2))),this.gnosisState.gnosisPoints+=l,this.gnosisState.highestSubnet>=4&&(this.gnosisState.unlockedUncappedMode=!0,this.gnosisState.unlockedTrueEndless=!0,this.unlockCodexEntry("entry_true_endless")),this.saveGnosis(),l}},wr="!@#$%^&*+=~/\\|<>?0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),Ar=["#1a4d1a","#00ff41","#39ff14","#00cc33","#ccffcc","#00ffcc","#1affe4"],Zo=class{state;hookBus;abilityManager;waveDirector;metaManager;frameCount=0;godMode=!1;breakpoints=new Map;onBreakpointHit;lastHitBreakpoint=null;unlockedZoneIndices=new Set;transitionDirection="forward";breakpointIdCounter=1;enemyGrid;particleIdCounter=1;projectileIdCounter=1;aoeIdCounter=1;summonIdCounter=1;pickupIdCounter=1;constructor(e,t="normal",i){this.hookBus=new Wo,this.abilityManager=new Ko(this.hookBus),this.waveDirector=new Yo,this.metaManager=i||new Na,this.enemyGrid=new Vo(75);const n=Xt[0],s=ii.generateTerrain(n),r=ii.createTollBridge(n),a=ii.createReturnBridge(n);this.state={player:e,enemies:[],projectiles:[],aoeZones:[],summons:[],pickups:[],deathParticles:[],terrain:s,tollBridge:r,returnBridge:a,currentZone:n,waveTimeSeconds:0,totalRunTimeSeconds:0,targetSurvivalSeconds:t==="normal"?900:1/0,runMode:t,killCount:0,zoneKillCount:0,totalDataShards:0,gnosisEarnedThisRun:0,zoneTransitionProgress:0,transitioning:!1,paused:!1,gameOver:!1,victory:!1,levelUpChoices:null,hotswapModalOpen:!1,screenShakeTrauma:0,recentHitEmissive:0,adversaryCurseLevel:this.metaManager.getGnosis().upgrades.adversaryOverdrive||0,statsTrack:{damageDealt:0,damageTaken:0,abilitiesEvolved:0,shardsCollected:0}},this.metaManager.applyMetaUpgradesToPlayer(this.state.player.stats,this.state.player),this.state.player.pickupRadius+=this.state.player.stats.pickupRadiusBonus,this.state.player.maxHp+=this.state.player.stats.maxHpBonus,this.state.player.currentHp=this.state.player.maxHp;const o=e.archetypeId==="the_null_process"?"hex_packet":e.abilities.size>0?Array.from(e.abilities.keys())[0]:"hex_packet";if(this.state.player.abilities.size===0){const l=this.abilityManager.createInstance(o,0);this.state.player.abilities.set(o,l),this.hookBus.dispatchEquip(this,l)}if(e.archetypeId==="the_null_process"){const l=this.abilityManager.createInstance("process_thread",1);this.state.player.abilities.set("process_thread",l),this.hookBus.dispatchEquip(this,l)}}update(e,t,i,n){const s=Math.min(e,Ai.MAX_DELTA_TIME_SEC);if(!(this.state.paused||this.state.gameOver||this.state.victory)){if(this.state.transitioning){this.state.zoneTransitionProgress+=s/.9,this.state.zoneTransitionProgress>=1&&this.finishZoneTransition();return}this.state.screenShakeTrauma>0&&(this.state.screenShakeTrauma=Math.max(0,this.state.screenShakeTrauma-s*3)),this.state.recentHitEmissive>0&&(this.state.recentHitEmissive=Math.max(0,this.state.recentHitEmissive-s*8)),this.updatePlayerMovement(s,t,i,n),this.state.player.corruptions.includes("memory_leak")&&(this.state.player.currentHp=Math.max(1,this.state.player.currentHp-s*1)),this.state.player.stats.hpRegenPerSec>0&&this.state.player.currentHp<this.state.player.maxHp&&(this.state.player.currentHp=Math.min(this.state.player.maxHp,this.state.player.currentHp+this.state.player.stats.hpRegenPerSec*s)),this.updateAbilities(s),this.waveDirector.update(this.state,s),this.updateEnemies(s),this.updateProjectiles(s),this.updateAoEZones(s),this.updateSummons(s),this.updatePickups(s),this.updateDeathParticles(s),this.checkTollBridge(s),this.state.player.currentHp<=0&&!this.state.gameOver?this.state.player.revivalsRemaining>0?this.triggerPlayerRevival():(this.state.gameOver=!0,this.state.gnosisEarnedThisRun=this.metaManager.recordRunEnd(this.state.totalRunTimeSeconds,this.state.killCount,this.state.currentZone.index,this.state.totalDataShards)):this.state.victory&&this.state.gnosisEarnedThisRun===0&&!this.state.gameOver&&(this.state.gnosisEarnedThisRun=this.metaManager.recordRunEnd(this.state.totalRunTimeSeconds,this.state.killCount,this.state.currentZone.index,this.state.totalDataShards)),this.godMode&&(this.state.player.currentHp=this.state.player.maxHp),this.frameCount++,this.checkBreakpoints()}}addBreakpoint(e){const t=`b${this.breakpointIdCounter++}`;let i;try{i=new Function("ctx",`with(ctx) {
          try {
            return Boolean(${e});
          } catch(e) {
            return false;
          }
        }`)}catch(s){throw new Error(`Invalid breakpoint expression: ${s.message}`)}const n={id:t,condition:e,fn:i,hitCount:0,enabled:!0};return this.breakpoints.set(t,n),n}removeBreakpoint(e){return e==="all"?(this.breakpoints.clear(),!0):this.breakpoints.delete(e)}checkBreakpoints(){if(this.breakpoints.size===0)return null;const e={state:this.state,player:this.state.player,enemies:this.state.enemies,projectiles:this.state.projectiles,aoeZones:this.state.aoeZones,zone:this.state.currentZone,kills:this.state.killCount,frame:this.frameCount,time:this.state.totalRunTimeSeconds,sim:this};for(const t of this.breakpoints.values())if(t.enabled)try{if(t.fn(e))return t.hitCount++,this.state.paused=!0,this.lastHitBreakpoint=t,this.onBreakpointHit&&this.onBreakpointHit(t,e),t}catch{}return this.lastHitBreakpoint=null,null}stepFrame(e=1/60){const t=this.state.paused;return this.state.paused=!1,this.update(e,{x:0,y:0},!1),this.lastHitBreakpoint||(this.state.paused=t),this.lastHitBreakpoint}giveWeapon(e,t=1,i=0,n=[]){const s=Ot[e];if(!s)return!1;let r=this.state.player.abilities.get(e);if(!r){const o=this.state.player.abilities.size;r=this.abilityManager.createInstance(e,o),this.state.player.abilities.set(e,r),this.hookBus.dispatchEquip(this.abilityManager,r)}r.level=Math.max(1,Math.min(s.maxLevel||12,t)),r.tier=Math.max(0,Math.min(3,i)),r.selectedBranches=[...n];const a=this.abilityManager.getEffectiveStats(r,this.state.player.stats);return r.totalCooldownMs=a.cooldownMs,!0}removeWeapon(e){const t=this.state.player.abilities.get(e);if(!t)return!1;this.hookBus.dispatchUnequip(this.abilityManager,t),this.state.player.abilities.delete(e);let i=0;return this.state.player.abilities.forEach(n=>{n.slotIndex=i++}),!0}setSlots(e){this.state.player.abilitySlots=Math.max(1,Math.min(16,Math.round(e)))}killAllEnemies(){const e=this.state.enemies.length;for(let t=this.state.enemies.length-1;t>=0;t--){const i=this.state.enemies[t];i.dead=!0,this.handleEnemyDeath(i)}return this.state.enemies=[],e}spawnEnemy(e="basic",t="ice",i,n){const s=this.state.player,r=Math.random()*Math.PI*2,a=320,o=i!==void 0?i:s.x+Math.cos(r)*a,l=n!==void 0?n:s.y+Math.sin(r)*a,c=as.createEnemy(t,e,o,l,1+(this.state.currentZone.index||0)*.25);return this.state.enemies.push(c),c}jumpToZone(e){let t;return typeof e=="number"?t=Xt[e%Xt.length]:t=Xt.find(i=>i.id===e||i.name.toLowerCase().includes(e.toLowerCase())),t?(this.state.currentZone=t,this.state.terrain=ii.generateTerrain(t),this.state.tollBridge=ii.createTollBridge(t),this.state.returnBridge=ii.createReturnBridge(t),this.state.zoneKillCount=0,this.state.enemies=[],this.state.projectiles=[],this.state.aoeZones=[],!0):!1}triggerPlayerRevival(){const e=this.state.player;e.revivalsRemaining-=1,e.currentHp=Math.round(e.maxHp*.6),e.shield=e.maxShield,e.iFrameTimeMs=3500,e.hitFlashTimeMs=600,this.state.screenShakeTrauma=1,this.state.recentHitEmissive=1,this.state.projectiles=this.state.projectiles.filter(i=>i.sourceFaction==="player");const t=this.enemyGrid.queryCircle(e.x,e.y,180);for(const i of t){const n=i.x-e.x,s=i.y-e.y,r=Math.hypot(n,s)||1;i.vx=n/r*360,i.vy=s/r*360,this.applyDamageToEnemy(i,50,"aoe")}this.hookBus.dispatchRevive(e)}updatePlayerMovement(e,t,i,n){const s=this.state.player;s.aimMode=i?"cursor":"auto";let r=t.x,a=t.y;const o=Math.hypot(r,a);if(o>1&&(r/=o,a/=o),o>.05){const l=s.speed*s.stats.speedMultiplier;s.x+=r*l*e,s.y+=a*l*e,i||(s.facingX=r,s.facingY=a)}if(Si.resolveTerrainCollisions(s,this.state.terrain),this.state.currentZone.bounds&&Si.constrainToBounds(s,this.state.currentZone.bounds),Si.updatePlayerCombatTimers(s,e),i&&n){s.aimTargetX=n.x,s.aimTargetY=n.y;const l=n.x-s.x,c=n.y-s.y,d=Math.hypot(l,c)||1;s.facingX=l/d,s.facingY=c/d}else{const l=this.findNearestEnemy(s.x,s.y,420);if(l){s.aimTargetX=l.x,s.aimTargetY=l.y;const c=l.x-s.x,d=l.y-s.y,h=Math.hypot(c,d)||1;s.facingX=c/h,s.facingY=d/h}else s.aimTargetX=s.x+s.facingX*100,s.aimTargetY=s.y+s.facingY*100}s.iFrameTimeMs===0&&s.shield<s.maxShield&&(s.shield=Math.min(s.maxShield,s.shield+e*1.5))}updateAbilities(e){const t=e*1e3,i=this.state.player;i.abilities.forEach(n=>{n.cooldownRemainingMs=Math.max(0,n.cooldownRemainingMs-t);const s=this.abilityManager.getEffectiveStats(n,i.stats);n.totalCooldownMs=s.cooldownMs;const r=n.definitionId;n.cooldownRemainingMs<=0&&(this.triggerAbilityFire(n,s),n.cooldownRemainingMs=s.cooldownMs),r==="process_thread"?(n.state.angle=(n.state.angle||0)+s.projectileSpeed*e,this.tickProcessThread(n,s)):r==="plasma_scythe_matrix"?(n.state.angle=(n.state.angle||0)+s.projectileSpeed*e,this.tickPlasmaScythe(n,s,e)):r==="static_field"&&this.tickStaticField(n,s,e)}),this.hookBus.dispatchTick(this,this.state,e)}triggerAbilityFire(e,t){const i=this.state.player;switch(e.definitionId){case"hex_packet":{const n=t.projectileCount+(i.stats.extraProjectiles||0),s=n>1?.35:0,r=Math.atan2(i.facingY,i.facingX);for(let a=0;a<n;a++){const o=n===1?r:r-s*.5+s/(n-1)*a,l=Math.cos(o)*t.projectileSpeed,c=Math.sin(o)*t.projectileSpeed;this.state.projectiles.push({id:`proj_${this.projectileIdCounter++}`,sourceFaction:"player",abilityId:"hex_packet",x:i.x+Math.cos(o)*(i.radius+6),y:i.y+Math.sin(o)*(i.radius+6),vx:l,vy:c,radius:t.radius,damage:t.damage,remainingLifeMs:t.durationMs,piercesRemaining:t.pierce,ricochetsRemaining:t.ricochet,color:"#00e5ff",trailColor:"#0055ff",hitEntityIds:new Set})}break}case"phantom_rounds":{const n=1+(i.stats.extraProjectiles||0),s=n>1?.25:0,r=Math.atan2(i.facingY,i.facingX);for(let a=0;a<n;a++){const o=n===1?r:r-s*.5+s/(n-1)*a;this.state.projectiles.push({id:`proj_${this.projectileIdCounter++}`,sourceFaction:"player",abilityId:"phantom_rounds",x:i.x,y:i.y,vx:Math.cos(o)*t.projectileSpeed,vy:Math.sin(o)*t.projectileSpeed,radius:t.radius,damage:t.damage,remainingLifeMs:t.durationMs,piercesRemaining:t.pierce,ricochetsRemaining:0,color:"#ffffff",trailColor:"#88ffff",mutationTags:["phases_walls"],hitEntityIds:new Set})}break}case"chain_arc":{const n=1+(i.stats.extraProjectiles||0),s=this.enemyGrid.queryCircle(i.x,i.y,350).filter(r=>!r.dead).slice(0,n);if(s.length===0){const r=this.findNearestEnemy(i.x,i.y,350);r&&s.push(r)}for(const r of s){const a=r.x-i.x,o=r.y-i.y,l=Math.hypot(a,o)||1;this.state.projectiles.push({id:`proj_${this.projectileIdCounter++}`,sourceFaction:"player",abilityId:"chain_arc",x:i.x,y:i.y,vx:a/l*t.projectileSpeed,vy:o/l*t.projectileSpeed,radius:t.radius,damage:t.damage,remainingLifeMs:t.durationMs,piercesRemaining:0,ricochetsRemaining:t.ricochet,color:"#00ffcc",hitEntityIds:new Set})}break}case"sigil_broadcast":{const n=e.selectedBranches.length>0&&e.selectedBranches[0]===0,s=e.selectedBranches.length>0&&e.selectedBranches[0]===1;this.state.aoeZones.push({id:`aoe_${this.aoeIdCounter++}`,abilityId:"sigil_broadcast",sourceFaction:"player",x:i.x,y:i.y,radius:t.radius,durationMs:t.durationMs,remainingMs:t.durationMs,tickRateMs:t.tickRateMs,tickTimerMs:0,damagePerTick:t.damage,color:"#00e5ff",pullFactor:n?30:0,knockbackFactor:s?60:0});break}case"shock_pulse":this.state.aoeZones.push({id:`aoe_${this.aoeIdCounter++}`,abilityId:"shock_pulse",sourceFaction:"player",x:i.x,y:i.y,radius:t.radius,durationMs:t.durationMs,remainingMs:t.durationMs,tickRateMs:t.tickRateMs,tickTimerMs:0,damagePerTick:t.damage,color:"#39ff14",attachToPlayer:!0}),this.state.screenShakeTrauma=Math.min(1,this.state.screenShakeTrauma+.25);break;case"emp_burst":this.state.aoeZones.push({id:`aoe_${this.aoeIdCounter++}`,abilityId:"emp_burst",sourceFaction:"player",x:i.x,y:i.y,radius:t.radius,durationMs:t.durationMs,remainingMs:t.durationMs,tickRateMs:t.tickRateMs,tickTimerMs:0,damagePerTick:t.damage,color:"#ff0055"});break;case"phase_burst":{const n=i.x+i.facingX*30,s=i.y+i.facingY*30;this.state.aoeZones.push({id:`aoe_${this.aoeIdCounter++}`,abilityId:"phase_burst",sourceFaction:"player",x:n,y:s,radius:t.radius,durationMs:t.durationMs,remainingMs:t.durationMs,tickRateMs:t.tickRateMs,tickTimerMs:0,damagePerTick:t.damage,color:"#00ff41"});break}case"null_field":this.state.aoeZones.push({id:`aoe_${this.aoeIdCounter++}`,abilityId:"null_field",sourceFaction:"player",x:i.x,y:i.y,radius:t.radius,durationMs:t.durationMs,remainingMs:t.durationMs,tickRateMs:t.tickRateMs,tickTimerMs:0,damagePerTick:t.damage,color:"#ff00aa",slowFactor:.5,pullFactor:20});break;case"daemon_wisp":{const n=1+i.stats.summonCapBonus+(t.projectileCount-1);this.state.summons.filter(s=>s.abilityId==="daemon_wisp").length<n&&this.state.summons.push({id:`summon_${this.summonIdCounter++}`,abilityId:"daemon_wisp",name:"Daemon Wisp",x:i.x+(Math.random()-.5)*40,y:i.y+(Math.random()-.5)*40,vx:0,vy:0,radius:t.radius,hp:60,maxHp:60,damage:t.damage,speed:t.projectileSpeed,remainingMs:999999,orbitAngle:Math.random()*Math.PI*2,orbitRadius:45,attackTimerMs:0});break}case"seeker_drone":{const n=1+i.stats.summonCapBonus;this.state.summons.filter(s=>s.abilityId==="seeker_drone").length<n&&this.state.summons.push({id:`summon_${this.summonIdCounter++}`,abilityId:"seeker_drone",name:"Seeker Drone",x:i.x,y:i.y,vx:0,vy:0,radius:t.radius,hp:80,maxHp:80,damage:t.damage,speed:t.projectileSpeed,remainingMs:999999,orbitAngle:0,orbitRadius:60,attackTimerMs:0});break}case"faction_spoof":{const n=this.findNearestEnemy(i.x,i.y,t.radius+60);n&&!n.isSpoofed&&(n.isSpoofed=!0,n.originalFaction=n.faction,n.spoofDurationMs=t.durationMs,this.state.recentHitEmissive=1);break}case"neural_spike":{const n=this.findNearestEnemy(i.x,i.y,t.range);if(n){const s=n.x-i.x,r=n.y-i.y,a=Math.hypot(s,r)||1;this.state.projectiles.push({id:`proj_${this.projectileIdCounter++}`,sourceFaction:"player",abilityId:"neural_spike",x:i.x,y:i.y,vx:s/a*t.projectileSpeed,vy:r/a*t.projectileSpeed,radius:t.radius,damage:t.damage,remainingLifeMs:t.durationMs,piercesRemaining:t.pierce,ricochetsRemaining:0,color:"#ffff00",hitEntityIds:new Set})}break}case"data_siphon":this.state.aoeZones.push({id:`aoe_${this.aoeIdCounter++}`,abilityId:"data_siphon",sourceFaction:"player",x:i.x,y:i.y,radius:t.radius,durationMs:t.durationMs,remainingMs:t.durationMs,tickRateMs:t.tickRateMs,tickTimerMs:0,damagePerTick:t.damage,color:"#00ffaa",attachToPlayer:!0});break;case"hex_singularity":{const n=Math.atan2(i.facingY,i.facingX),s=t.projectileCount+(i.stats.extraProjectiles||0);for(let r=0;r<s;r++){const a=n+(s>1?(r-(s-1)*.5)*.25:0);this.state.projectiles.push({id:`proj_${this.projectileIdCounter++}`,sourceFaction:"player",abilityId:"hex_singularity",x:i.x,y:i.y,vx:Math.cos(a)*t.projectileSpeed,vy:Math.sin(a)*t.projectileSpeed,radius:t.radius*.2,damage:t.damage,remainingLifeMs:t.durationMs,piercesRemaining:t.pierce+(i.stats.pierceBonus||0),ricochetsRemaining:t.ricochet+(i.stats.ricochetBonus||0),color:"#ff00ff",trailColor:"#00ffff",hitEntityIds:new Set})}this.state.aoeZones.push({id:`aoe_${this.aoeIdCounter++}`,abilityId:"hex_singularity_pulse",sourceFaction:"player",x:i.x,y:i.y,radius:t.radius,durationMs:800,remainingMs:800,tickRateMs:200,tickTimerMs:0,damagePerTick:t.damage*.4,color:"#ff00ff",pullFactor:35});break}case"hivemind_parasite":{const n=t.projectileCount+(i.stats.summonCapBonus||0);this.state.summons.filter(s=>s.abilityId==="hivemind_parasite").length<n&&this.state.summons.push({id:`summon_${this.summonIdCounter++}`,abilityId:"hivemind_parasite",name:"Hivemind Parasite",x:i.x,y:i.y,vx:0,vy:0,radius:t.radius,hp:120,maxHp:120,damage:t.damage,speed:t.projectileSpeed,remainingMs:999999,orbitAngle:Math.random()*Math.PI*2,orbitRadius:55,attackTimerMs:0});break}case"storm_cascade_core":{const n=t.projectileCount+(i.stats.extraProjectiles||0);for(let s=0;s<n;s++){const r=this.findNearestEnemy(i.x,i.y,400);if(r){const a=r.x-i.x,o=r.y-i.y,l=Math.hypot(a,o)||1;this.state.projectiles.push({id:`proj_${this.projectileIdCounter++}`,sourceFaction:"player",abilityId:"storm_cascade_core",x:i.x,y:i.y,vx:a/l*t.projectileSpeed,vy:o/l*t.projectileSpeed,radius:6,damage:t.damage,remainingLifeMs:t.durationMs,piercesRemaining:0,ricochetsRemaining:t.ricochet+(i.stats.ricochetBonus||0),color:"#00ffff",hitEntityIds:new Set})}}this.state.aoeZones.push({id:`aoe_${this.aoeIdCounter++}`,abilityId:"storm_cascade_pulse",sourceFaction:"player",x:i.x,y:i.y,radius:t.radius,durationMs:300,remainingMs:300,tickRateMs:150,tickTimerMs:0,damagePerTick:t.damage*.6,color:"#39ff14",attachToPlayer:!0});break}}}tickProcessThread(e,t){const i=this.state.player,n=e.state.angle||0,s=(t.projectileCount||1)+(i.stats.extraProjectiles||0),r=t.radius;for(let a=0;a<s;a++){const o=n+a*Math.PI*2/s,l=i.x+Math.cos(o)*r,c=i.y+Math.sin(o)*r,d=this.enemyGrid.queryCircle(l,c,14);for(const h of d)h.dead||this.applyDamageToEnemy(h,t.damage*.25,"melee")}}tickPlasmaScythe(e,t,i){const n=this.state.player,s=e.state.angle||0,r=(t.projectileCount||3)+(n.stats.extraProjectiles||0),a=t.radius;for(let o=0;o<r;o++){const l=s+o*Math.PI*2/r,c=n.x+Math.cos(l)*a,d=n.y+Math.sin(l)*a,h=this.enemyGrid.queryCircle(c,d,22);for(const u of h)u.dead||this.applyDamageToEnemy(u,t.damage*.4,"melee")}if(e.state.zapTimer=(e.state.zapTimer||0)+i,e.state.zapTimer>=.45){e.state.zapTimer=0;const o=this.findNearestEnemy(n.x,n.y,250);o&&this.applyDamageToEnemy(o,t.damage*.5,"aura")}}tickStaticField(e,t,i){const n=this.state.player,s=this.enemyGrid.queryCircle(n.x,n.y,t.radius);for(const r of s)r.dead||this.applyDamageToEnemy(r,t.damage*i,"aura")}updateEnemies(e){const t=this.state.player;this.enemyGrid.clear();const i=this.state.enemies,n=i.length;for(let s=0;s<n;s++){const r=i[s];r.dead||this.enemyGrid.insert(r)}Si.applyEnemySeparation(i,e);for(let s=0;s<n;s++){const r=i[s];if(!r.dead&&!r.isSpoofed){const a=t.x-r.x,o=t.y-r.y,l=t.radius+r.radius;a*a+o*o<=l*l&&Si.handlePlayerHit(t,r.damage,r.x,r.y)&&(this.state.screenShakeTrauma=Math.min(1,this.state.screenShakeTrauma+.4),this.state.recentHitEmissive=1,this.state.statsTrack.damageTaken+=r.damage,this.hookBus.dispatchDamaged(this,this.state,r.damage))}}if(as.updateEnemies(this.state,e),this.state.currentZone.bounds)for(const s of i)s.dead||Si.constrainToBounds(s,this.state.currentZone.bounds);for(let s=n-1;s>=0;s--){const r=i[s];r.dead&&(this.handleEnemyDeath(r),i.splice(s,1))}}updateProjectiles(e){const t=e*1e3,i=this.state.projectiles;for(let n=i.length-1;n>=0;n--){const s=i[n];if(s.remainingLifeMs-=t,s.remainingLifeMs<=0){if(s.abilityId==="phantom_rounds"){const r=this.state.player.abilities.get("phantom_rounds");r&&r.selectedBranches.length>2&&r.selectedBranches[2]===1&&this.state.aoeZones.push({id:`aoe_singularity_${this.aoeIdCounter++}`,abilityId:"hex_singularity_pulse",sourceFaction:"player",x:s.x,y:s.y,radius:45,durationMs:900,remainingMs:900,tickRateMs:150,tickTimerMs:0,damagePerTick:Math.round(s.damage*.75),color:"#ff00ff",pullFactor:40})}i.splice(n,1);continue}if(s.x+=s.vx*e,s.y+=s.vy*e,s.sourceFaction==="player"){const r=this.enemyGrid.queryCircle(s.x,s.y,s.radius);let a=!1;for(const o of r)if(!(o.dead||s.hitEntityIds.has(o.id))){if(s.hitEntityIds.add(o.id),this.applyDamageToEnemy(o,s.damage,"projectile",s),s.abilityId==="hex_packet"){const l=this.state.player.abilities.get("hex_packet");l&&l.selectedBranches.length>1&&l.selectedBranches[1]===1&&this.state.aoeZones.push({id:`aoe_payload_${this.aoeIdCounter++}`,abilityId:"payload_exploit",sourceFaction:"player",x:s.x,y:s.y,radius:35,durationMs:350,remainingMs:350,tickRateMs:100,tickTimerMs:0,damagePerTick:Math.round(s.damage*.5),color:"#ffaa00"})}if(s.piercesRemaining>0)s.piercesRemaining-=1;else if(s.ricochetsRemaining>0){s.ricochetsRemaining-=1;const l=this.findNearestEnemy(s.x,s.y,160,o.id);if(l){const c=this.state.player.abilities.get("chain_arc"),d=c&&c.selectedBranches.length>0&&c.selectedBranches[0]===0;s.abilityId==="chain_arc"&&d&&this.state.aoeZones.push({id:`tether_gate_${this.aoeIdCounter++}`,abilityId:"static_web_gate",sourceFaction:"player",x:o.x,y:o.y,x2:l.x,y2:l.y,radius:14,durationMs:2500,remainingMs:2500,tickRateMs:150,tickTimerMs:0,damagePerTick:Math.round(s.damage*.45),color:"#00ffff",shape:"tether_gate"});const h=l.x-s.x,u=l.y-s.y,m=Math.hypot(h,u)||1,v=Math.hypot(s.vx,s.vy);s.vx=h/m*v,s.vy=u/m*v}else s.vx=-s.vx,s.vy=-s.vy}else{a=!0;break}}a&&i.splice(n,1)}else{const r=this.state.player,a=r.x-s.x,o=r.y-s.y,l=r.radius+s.radius;a*a+o*o<=l*l&&(Si.handlePlayerHit(r,s.damage,s.x,s.y)&&(this.state.screenShakeTrauma=Math.min(1,this.state.screenShakeTrauma+.35),this.state.recentHitEmissive=1,this.state.statsTrack.damageTaken+=s.damage),i.splice(n,1))}}}updateAoEZones(e){const t=e*1e3,i=this.state.aoeZones,n=this.state.player;for(let s=i.length-1;s>=0;s--){const r=i[s];if(r.remainingMs-=t,r.remainingMs<=0){i.splice(s,1);continue}if(r.attachToPlayer&&(r.x=n.x,r.y=n.y),r.tickTimerMs+=t,r.tickTimerMs>=r.tickRateMs)if(r.tickTimerMs-=r.tickRateMs,r.shape==="tether_gate"&&r.x2!==void 0&&r.y2!==void 0){const a=(r.x+r.x2)*.5,o=(r.y+r.y2)*.5,l=Math.hypot(r.x2-r.x,r.y2-r.y)*.5,c=this.enemyGrid.queryCircle(a,o,l+20),d=r.x2-r.x,h=r.y2-r.y,u=d*d+h*h||1;for(const m of c)if(!m.dead){const v=Math.max(0,Math.min(1,((m.x-r.x)*d+(m.y-r.y)*h)/u)),M=r.x+v*d,p=r.y+v*h,f=(m.x-M)*(m.x-M)+(m.y-p)*(m.y-p),y=m.radius+r.radius;f<=y*y&&this.applyDamageToEnemy(m,r.damagePerTick,"aoe",r)}}else{const a=this.enemyGrid.queryCircle(r.x,r.y,r.radius);for(const o of a)if(!o.dead){if(this.applyDamageToEnemy(o,r.damagePerTick,"aoe",r),r.pullFactor){const l=r.x-o.x,c=r.y-o.y,d=Math.hypot(l,c)||1;o.x+=l/d*r.pullFactor*e,o.y+=c/d*r.pullFactor*e}else if(r.knockbackFactor){const l=o.x-r.x,c=o.y-r.y,d=Math.hypot(l,c)||1;o.x+=l/d*r.knockbackFactor*e,o.y+=c/d*r.knockbackFactor*e}}}}}updateSummons(e){const t=e*1e3,i=this.state.summons,n=this.state.player;for(let s=i.length-1;s>=0;s--){const r=i[s];r.attackTimerMs=Math.max(0,r.attackTimerMs-t),r.orbitAngle+=2*e;const a=n.x+Math.cos(r.orbitAngle)*r.orbitRadius,o=n.y+Math.sin(r.orbitAngle)*r.orbitRadius;if(r.x+=(a-r.x)*5*e,r.y+=(o-r.y)*5*e,r.attackTimerMs<=0){const l=this.findNearestEnemy(r.x,r.y,220);l&&(r.attackTimerMs=450,this.applyDamageToEnemy(l,r.damage,"summon",r))}}}updatePickups(e){const t=this.state.player,i=this.state.pickups,n=t.pickupRadius,s=n*n;for(let r=i.length-1;r>=0;r--){const a=i[r],o=t.x-a.x,l=t.y-a.y,c=o*o+l*l;if(c<=s||a.attracted){a.attracted=!0;const d=Math.sqrt(c)||1,h=360;a.x+=o/d*h*e,a.y+=l/d*h*e,d<=t.radius+a.radius&&(this.collectPickup(a),i.splice(r,1))}}}collectPickup(e){const t=this.state.player;if(e.type==="xp"){const i=Math.round(e.value*t.stats.xpGainMultiplier);t.xp+=i,t.xp>=t.xpToNext&&this.triggerLevelUp()}else e.type==="shard"?(this.state.totalDataShards+=e.value,this.state.statsTrack.shardsCollected+=e.value):e.type==="heal"&&(t.currentHp=Math.min(t.maxHp,t.currentHp+e.value))}triggerLevelUp(){const e=this.state.player;e.level+=1,e.xp-=e.xpToNext,e.xpToNext=Math.round(e.xpToNext*1.35+5);const t=this.generateLevelUpChoices();this.state.levelUpChoices=t,this.state.paused=!0}generateLevelUpChoices(){const e=this.state.player,t=Array.from(e.abilities.values()),i=Math.max(2,3+e.stats.extraCardChoices),n=p=>{const f=[...p];for(let y=f.length-1;y>0;y--){const E=Math.floor(Math.random()*(y+1));[f[y],f[E]]=[f[E],f[y]]}return f},s=[];for(const p of Xo){const f=e.abilities.get(p.requiredAbilityA),y=e.abilities.get(p.requiredAbilityB);f&&y&&f.level>=p.minLevelA&&y.level>=p.minLevelB&&s.push({type:"fusion_synthesis",abilityId:p.resultingAbilityId,title:p.name,category:"fusion",icon:p.icon,currentLevel:1,targetLevel:4,tierDelta:1,statDeltas:[p.tagline,p.description],isEvolution:!0,fusionConfig:{abilityA:p.requiredAbilityA,abilityB:p.requiredAbilityB,newAbilityId:p.resultingAbilityId}})}for(const p of t)if(p.level===3||p.level===7||p.level===11){const f=Ot[p.definitionId],y=p.level===3?f.evolutions.tier1:p.level===7?f.evolutions.tier2:f.evolutions.tier3;s.push({type:"evolution",abilityId:p.definitionId,title:`EVOLVE: ${y[0].name}`,category:f.category,icon:f.icon,currentLevel:p.level,targetLevel:p.level+1,tierDelta:1,statDeltas:[y[0].tagline,y[0].description],branchIndex:0,evolutionDetails:y[0],isEvolution:!0}),s.push({type:"evolution",abilityId:p.definitionId,title:`EVOLVE: ${y[1].name}`,category:f.category,icon:f.icon,currentLevel:p.level,targetLevel:p.level+1,tierDelta:1,statDeltas:[y[1].tagline,y[1].description],branchIndex:1,evolutionDetails:y[1],isEvolution:!0})}const r=[];for(const p of t)if(p.level<12&&p.level!==3&&p.level!==7&&p.level!==11){const f=Ot[p.definitionId],y=this.abilityManager.getEffectiveStats(p,e.stats),E={...p,level:p.level+1},_=this.abilityManager.getEffectiveStats(E,e.stats),w=[];_.damage>y.damage&&w.push(`Damage: ${Math.round(y.damage)} -> ${Math.round(_.damage)} (+${Math.round(_.damage-y.damage)})`),_.cooldownMs<y.cooldownMs&&w.push(`Cooldown: ${Math.round(y.cooldownMs)}ms -> ${Math.round(_.cooldownMs)}ms`),_.radius>y.radius&&w.push(`Radius: ${Math.round(y.radius)}px -> ${Math.round(_.radius)}px`),r.push({type:"upgrade_ability",abilityId:p.definitionId,title:`${f.name} Lv.${p.level+1}`,category:f.category,icon:f.icon,currentLevel:p.level,targetLevel:p.level+1,statDeltas:w.length>0?w:["Enhanced potency"]})}const a=[],o=[],l=Object.keys(Es);for(const p of l){const f=Es[p],y=e.stats.activeModifiers[p]||0;if(y<f.maxRank){const E={type:"system_modifier",abilityId:p,modifierId:p,title:`${f.icon} ${f.name} [Rank ${y+1}/${f.maxRank}]`,category:"modifier",icon:f.icon,currentLevel:y,targetLevel:y+1,statDeltas:[f.tagline,...f.deltasPerRank]};y>0?a.push(E):o.push(E)}}const c=[];if(e.abilities.size<e.abilitySlots){const p=Object.keys(Ot).filter(f=>!f.startsWith("hex_singularity")&&!f.startsWith("plasma_scythe")&&!f.startsWith("hivemind_")&&!f.startsWith("storm_cascade"));for(const f of p)if(!e.abilities.has(f)){const y=Ot[f];c.push({type:"new_ability",abilityId:f,title:`NEW: ${y.name}`,category:y.category,icon:y.icon,currentLevel:0,targetLevel:1,statDeltas:[`Base DMG: ${y.baseStats.damage}`,`Cooldown: ${y.baseStats.cooldownMs}ms`,y.description]})}}const d=[],h=new Set,u=p=>{const f=p.type==="system_modifier"?`mod_${p.modifierId}`:p.type==="evolution"?`evo_${p.abilityId}_${p.branchIndex}`:p.type==="fusion_synthesis"?`fusion_${p.abilityId}`:`ability_${p.abilityId}`;return h.has(f)?!1:(h.add(f),d.push(p),!0)};for(const p of n(s)){if(d.length>=i||d.length>=2)break;u(p)}const m=n([...r,...a]);m.length>0&&d.length<i&&(u(m[0]),m.length>1&&Math.random()<.65&&d.length<i&&u(m[1]));const v=n([...a,...o]);if(v.length>0&&d.length<i&&(!d.some(p=>p.type==="system_modifier")||Math.random()<.6)){for(const p of v)if(u(p))break}if(e.abilities.size<e.abilitySlots&&c.length>0&&d.length<i){const p=n(c);for(const f of p)if(u(f))break}const M=n([...r,...a,...o,...c,...s]);for(const p of M){if(d.length>=i)break;u(p)}return n(d).slice(0,i)}selectUpgradeChoice(e){if(!this.state.levelUpChoices||e<0||e>=this.state.levelUpChoices.length)return;const t=this.state.levelUpChoices[e],i=this.state.player;if(t.type==="fusion_synthesis"&&t.fusionConfig)this.abilityManager.fuseAbilities(this.state,t.fusionConfig.abilityA,t.fusionConfig.abilityB,t.fusionConfig.newAbilityId),this.state.statsTrack.abilitiesEvolved+=1;else if(t.type==="system_modifier"&&t.modifierId){const n=Es[t.modifierId];if(n){const s=(i.stats.activeModifiers[t.modifierId]||0)+1;i.stats.activeModifiers[t.modifierId]=s,n.apply(i.stats,i,s)}}else if(t.type==="new_ability"){const n=i.abilities.size,s=this.abilityManager.createInstance(t.abilityId,n);i.abilities.set(t.abilityId,s),this.hookBus.dispatchEquip(this,s)}else{const n=i.abilities.get(t.abilityId);n&&(this.abilityManager.upgradeAbility(n,t.branchIndex),t.isEvolution&&(this.state.statsTrack.abilitiesEvolved+=1))}this.state.levelUpChoices=null,this.state.paused=!1}applyDamageToEnemy(e,t,i,n){e.dead||(e.hp-=t,e.hitFlashMs=90,this.state.statsTrack.damageDealt+=t,this.hookBus.dispatchHit(this,this.state,e,t,i,n),e.hp<=0&&(e.dead=!0))}handleEnemyDeath(e){this.state.killCount+=1,this.state.zoneKillCount+=1,this.spawnAsciiDeathBurst(e.x,e.y),this.state.pickups.push({id:`pickup_${this.pickupIdCounter++}`,type:"xp",x:e.x,y:e.y,vx:0,vy:0,value:e.xpValue,radius:6,attracted:!1,color:"#00e5ff"}),(Math.random()<.35||e.shardValue>1)&&this.state.pickups.push({id:`pickup_${this.pickupIdCounter++}`,type:"shard",x:e.x+(Math.random()-.5)*16,y:e.y+(Math.random()-.5)*16,vx:0,vy:0,value:e.shardValue||1,radius:7,attracted:!1,color:"#ffaa00"}),Math.random()<.05&&this.state.pickups.push({id:`pickup_${this.pickupIdCounter++}`,type:"heal",x:e.x,y:e.y,vx:0,vy:0,value:15,radius:7,attracted:!1,color:"#39ff14"}),this.hookBus.dispatchKill(this,this.state,e,e.x,e.y)}spawnAsciiDeathBurst(e,t){const i=10+Math.floor(Math.random()*19);for(let n=0;n<i;n++){const s=wr[Math.floor(Math.random()*wr.length)],r=Ar[Math.floor(Math.random()*Ar.length)],a=Math.random()*Math.PI*2,o=70+Math.random()*160,l=450+Math.random()*300,c=11+Math.floor(Math.random()*8);this.state.deathParticles.push({id:`p_${this.particleIdCounter++}`,char:s,x:e,y:t,vx:Math.cos(a)*o,vy:Math.sin(a)*o,spin:(Math.random()-.5)*8,angle:Math.random()*Math.PI*2,size:c,color:r,lifeMs:l,maxLifeMs:l})}}updateDeathParticles(e){const t=e*1e3,i=this.state.deathParticles;for(let n=i.length-1;n>=0;n--){const s=i[n];if(s.lifeMs-=t,s.lifeMs<=0){i.splice(n,1);continue}s.x+=s.vx*e,s.y+=s.vy*e,s.vx*=.94,s.vy*=.94,s.angle+=s.spin*e}}checkTollBridge(e){if(this.state.transitioning)return;const t=this.state.player;this.state.zoneKillCount>=this.state.currentZone.killMilestone&&(this.unlockedZoneIndices.add(this.state.currentZone.index),this.state.tollBridge.unlocked=!0);const i=this.state.tollBridge;if(i.unlocked){const s=t.x-i.x,r=t.y-i.y;if(s*s+r*r<=i.radius*i.radius){this.transitionDirection="forward",this.state.transitioning=!0,this.state.zoneTransitionProgress=0;return}}const n=this.state.returnBridge;if(n&&n.unlocked){const s=t.x-n.x,r=t.y-n.y;if(s*s+r*r<=n.radius*n.radius){this.transitionDirection="return",this.state.transitioning=!0,this.state.zoneTransitionProgress=0;return}}}finishZoneTransition(){this.state.transitioning=!1,this.state.zoneTransitionProgress=0;let e=this.state.currentZone.index;this.transitionDirection==="forward"?e=Math.min(Xt.length-1,this.state.currentZone.index+1):e=Math.max(0,this.state.currentZone.index-1);const t=Xt[e];this.state.currentZone=t,this.state.zoneKillCount=0;for(const i of this.state.pickups)if(i.type==="shard")this.state.totalDataShards+=i.value,this.state.statsTrack.shardsCollected+=i.value;else if(i.type==="xp"){const n=Math.round(i.value*this.state.player.stats.xpGainMultiplier);this.state.player.xp+=n}this.state.player.xp>=this.state.player.xpToNext&&this.triggerLevelUp(),this.state.pickups=[],this.state.enemies=[],this.state.projectiles=[],this.state.aoeZones=[],this.state.deathParticles=[],this.enemyGrid.clear(),this.waveDirector.resetZone(),this.state.terrain=ii.generateTerrain(t),this.state.tollBridge=ii.createTollBridge(t),this.state.returnBridge=ii.createReturnBridge(t),this.unlockedZoneIndices.has(t.index)&&(this.state.tollBridge.unlocked=!0),this.transitionDirection==="forward"?(this.state.player.x=0,this.state.player.y=t.bounds?t.bounds.maxY-110:450,this.state.player.facingX=0,this.state.player.facingY=-1):(this.state.player.x=0,this.state.player.y=t.bounds?t.bounds.minY+110:-450,this.state.player.facingX=0,this.state.player.facingY=1),this.transitionDirection==="forward"&&this.state.totalDataShards>=this.state.tollBridge.shardToll&&(this.state.totalDataShards-=this.state.tollBridge.shardToll,this.state.player.shield=this.state.player.maxShield,this.state.player.stats.damageMultiplier*=1.1)}findNearestEnemy(e,t,i,n){const s=this.enemyGrid.queryCircle(e,t,i);let r=null,a=i*i;for(const o of s){if(o.dead||o.id===n)continue;const l=o.x-e,c=o.y-t,d=l*l+c*c;d<a&&(a=d,r=o)}return r}},jo={thread:{id:"thread",name:"Thread Affinity",category:"melee",cost:2,description:"Specializes in high-speed process threads and localized slice attacks.",passiveBonusDescription:"+20% Melee Damage & +15% Slice Reach",applyPassive:e=>{e.damageMultiplier*=1.15,e.affinityWeights.melee=(e.affinityWeights.melee||1)*3}},broadcast:{id:"broadcast",name:"Broadcast Affinity",category:"aoe",cost:2,description:"Expands wireless sigil frequencies and electromagnetic pulse width.",passiveBonusDescription:"+20% AoE Radius & Frequency",applyPassive:e=>{e.aoeRadiusMultiplier*=1.2,e.affinityWeights.aoe=(e.affinityWeights.aoe||1)*3}},harvest:{id:"harvest",name:"Harvest Affinity",category:"economy",cost:2,description:"Optimizes packet scavenging and raw memory extraction from defeated ICE.",passiveBonusDescription:"+25px Pickup Radius & +15% Data Shard Yield",applyPassive:e=>{e.pickupRadiusBonus+=25,e.xpGainMultiplier*=1.15,e.affinityWeights.economy=(e.affinityWeights.economy||1)*3}},binding:{id:"binding",name:"Binding Affinity",category:"summon",cost:3,description:"Tethers feral subroutines and background worker daemons to your thread.",passiveBonusDescription:"+1 Summon Cap & +25% Minion Velocity",applyPassive:e=>{e.summonCapBonus+=1,e.affinityWeights.summon=(e.affinityWeights.summon||1)*3}},clock:{id:"clock",name:"Clock Drift Affinity",category:"temporal",cost:3,description:"Manipulates CPU cycles to accelerate internal instruction execution.",passiveBonusDescription:"-15% Global Ability Cooldowns",applyPassive:e=>{e.cooldownMultiplier*=.85,e.affinityWeights.temporal=(e.affinityWeights.temporal||1)*3}},terrain:{id:"terrain",name:"Terrain Rewrite Affinity",category:"terrain",cost:2,description:"Rewrites subnet floor topologies and drops persistent memory fields.",passiveBonusDescription:"+30% Zone Field Duration & Barrier Integrity",applyPassive:e=>{e.durationMultiplier*=1.3,e.affinityWeights.terrain=(e.affinityWeights.terrain||1)*3}},exploit:{id:"exploit",name:"Exploit Affinity",category:"debuff",cost:2,description:"Injects memetic corruption into enemy routing tables, triggering faction flips.",passiveBonusDescription:"+35% Debuff Duration & +20% Allegiance Spoof Rate",applyPassive:e=>{e.durationMultiplier*=1.25,e.affinityWeights.debuff=(e.affinityWeights.debuff||1)*3}}},Jo={minus_hotswap:{id:"minus_hotswap",name:"Restricted Memory Hot-Swap",tier:1,refund:1,description:"Lose 1 Hotswap slot allowance for this incarnation.",applyCorruption:e=>{e.hotswaps=Math.max(0,e.hotswaps-1)}},minus_card_choice:{id:"minus_card_choice",name:"Narrow Bandwidth Cache",tier:1,refund:1,description:"Level up card choice reduced from 3 to 2 options.",applyCorruption:e=>{e.stats.extraCardChoices-=1}},locked_evolution:{id:"locked_evolution",name:"Deterministic Firmware",tier:1,refund:1,description:"Tier evolutions are automatically locked into branch Alpha.",applyCorruption:e=>{}},fragile_core:{id:"fragile_core",name:"Unshielded Bus",tier:2,refund:2,description:"Take +25% increased damage from all enemy factions.",applyCorruption:e=>{e.stats.damageTakenMultiplier*=1.25}},packet_loss:{id:"packet_loss",name:"Packet Loss",tier:2,refund:2,description:"-20% XP acquisition from collected data packets.",applyCorruption:e=>{e.stats.xpGainMultiplier*=.8}},drag_coefficient:{id:"drag_coefficient",name:"Instruction Thrashing",tier:2,refund:2,description:"-20% Player Movement Velocity.",applyCorruption:e=>{e.speed*=.8,e.stats.speedMultiplier*=.8}},memory_leak:{id:"memory_leak",name:"Active Memory Leak (CRITICAL)",tier:3,refund:4,description:"Continuous memory drain: -1 HP every second unless healing or siphon active.",applyCorruption:e=>{}},legacy_process:{id:"legacy_process",name:"Deprecated Instruction Set (CRITICAL)",tier:3,refund:4,description:"Projectile category abilities are completely banned from your upgrade pool.",applyCorruption:e=>{e.stats.affinityWeights.projectile=0}},known_exploit:{id:"known_exploit",name:"Compromised Certificate (CRITICAL)",tier:3,refund:4,description:"Hostile ICE aggressive targeting radius increased; enemies move 20% faster.",applyCorruption:e=>{}},clock_corruption:{id:"clock_corruption",name:"Jittery Clock (CRITICAL)",tier:3,refund:4,description:"Ability cooldowns have +/- 20% random timing variance.",applyCorruption:e=>{}}},gn=[{id:"the_phantom_thread",name:"The Phantom Thread",subtitle:"High-Velocity Melee Slicer",affinities:["thread","clock"],corruptions:["minus_hotswap"],startingAbility:"process_thread",bonusStats:{pickupRadiusBonus:15},description:"Darting process slicing through ICE lines with high temporal frequency."},{id:"the_archivist",name:"The Archivist",subtitle:"Data Siphon & Debuff Harvester",affinities:["harvest","exploit"],corruptions:["drag_coefficient"],startingAbility:"data_siphon",bonusStats:{xpGainMultiplier:1.15},description:"Extracts deep telemetry from corrupted nodes while weakening enemy protocols."},{id:"the_exorcist",name:"The Exorcist",subtitle:"Daemon Tether & Minion Swarm",affinities:["binding","exploit"],corruptions:["minus_card_choice"],startingAbility:"daemon_wisp",bonusStats:{summonCapBonus:1},description:"Binds rogue processes to fight on your behalf, turning hostile swarms inside out."},{id:"the_signal_ghost",name:"The Signal Ghost",subtitle:"Electromagnetic Field Broadcaster",affinities:["broadcast","terrain"],corruptions:["fragile_core"],startingAbility:"sigil_broadcast",bonusStats:{aoeRadiusMultiplier:1.15},description:"Pulses destructive radio waves that blanket the subnet in lethal static zones."},{id:"the_null_process",name:"The Null Process",subtitle:"High-Risk Corrupted Kernel",affinities:["thread","broadcast","harvest","binding"],corruptions:["memory_leak","known_exploit"],startingAbility:"hex_packet",bonusStats:{damageMultiplier:1.3},description:"A bleeding, dying core that deals massive damage but constantly leaks health."}];function Qo(){return{damageMultiplier:1,speedMultiplier:1,aoeRadiusMultiplier:1,cooldownMultiplier:1,projectileSpeedMultiplier:1,durationMultiplier:1,xpGainMultiplier:1,damageTakenMultiplier:1,summonCapBonus:0,extraCardChoices:0,pickupRadiusBonus:0,maxHpBonus:0,armor:0,hpRegenPerSec:0,extraProjectiles:0,pierceBonus:0,ricochetBonus:0,affinityWeights:{projectile:1,aoe:1,melee:1,terrain:1,summon:1,debuff:1,economy:1,temporal:1,passive:1},activeModifiers:{}}}function el(e,t,i){const n={x:0,y:0,radius:14,baseHp:100,maxHp:100,currentHp:100,shield:25,maxShield:25,speed:185,pickupRadius:55,abilitySlots:4,hotswaps:2,revivalsRemaining:0,maxRevivals:0,level:1,xp:0,xpToNext:8,iFrameTimeMs:0,hitFlashTimeMs:0,knockbackVx:0,knockbackVy:0,knockbackTimeMs:0,facingX:1,facingY:0,aimMode:"auto",aimTargetX:0,aimTargetY:0,abilities:new Map,affinities:[],corruptions:[],archetypeId:e,stats:Qo()};let s=[],r=[];if(e==="blank")s=t||[],r=i||[];else{const a=gn.find(o=>o.id===e)||gn[0];s=[...a.affinities],r=[...a.corruptions],a.bonusStats&&Object.assign(n.stats,a.bonusStats)}n.affinities=s,n.corruptions=r;for(const a of s){const o=jo[a];o&&o.applyPassive(n.stats)}for(const a of r){const o=Jo[a];o&&o.applyCorruption(n)}return n.pickupRadius+=n.stats.pickupRadiusBonus,n.maxHp+=n.stats.maxHpBonus,n.currentHp=n.maxHp,n}var er=1e3,li=1001,tr=1002,Rt=1003,tl=1004,il=1005,Yt=1006,nl=1007,gs=1008,vi=1009,sl=1010,rl=1011,Ua=1012,al=1013,Pi=1014,vs=1015,_i=1016,Oa=1017,ka=1018,ar=1020,ol=35902,ll=35899,cl=1021,dl=1022,os=1023,yn=1026,ls=1027,hl=1028,Fa=1029,cs=1030,Ba=1031,Ga=1033,ul=33776,fl=33777,pl=33778,ml=33779,gl=35840,vl=35841,_l=35842,yl=35843,xl=36196,Ml=37492,Sl=37496,bl=37488,El=37489,Tl=37490,wl=37491,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Ul=37816,Ol=37817,kl=37818,Fl=37819,Bl=37820,Gl=37821,Hl=36492,zl=36494,Vl=36495,Wl=36283,Xl=36284,Kl=36285,ql=36286,ds=2300,ir=2301,ws=2302,Rr=2303,Cr=2400,Pr=2401,Ir=2402,Yl=3200;var Kt="srgb",nr="srgb-linear",hs="linear",us="srgb",As=7680;var $l=35044;var Ii=2e3;function Zl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function jl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function fs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Jl(){const e=fs("canvas");return e.style.display="block",e}var Lr={},Qi=null;function Dr(...e){const t="THREE."+e.shift();Qi?Qi("log",t,...e):console.log(t,...e)}function Ha(e){const t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ee(...e){e=Ha(e);const t="THREE."+e.shift();if(Qi)Qi("warn",t,...e);else{const i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Pe(...e){e=Ha(e);const t="THREE."+e.shift();if(Qi)Qi("error",t,...e);else{const i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function ts(...e){const t=e.join(" ");t in Lr||(Lr[t]=!0,Ee(...e))}function Ql(e,t,i){return new Promise(function(n,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,i);break;default:n()}}setTimeout(r,i)})}var ec={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nr=1234567,vn=Math.PI/180,xn=180/Math.PI;function nn(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[e&255]+bt[e>>8&255]+bt[e>>16&255]+bt[e>>24&255]+"-"+bt[t&255]+bt[t>>8&255]+"-"+bt[t>>16&15|64]+bt[t>>24&255]+"-"+bt[i&63|128]+bt[i>>8&255]+"-"+bt[i>>16&255]+bt[i>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function Be(e,t,i){return Math.max(t,Math.min(i,e))}function or(e,t){return(e%t+t)%t}function tc(e,t,i,n,s){return n+(e-t)*(s-n)/(i-t)}function ic(e,t,i){return e!==t?(i-e)/(t-e):0}function _n(e,t,i){return(1-i)*e+i*t}function nc(e,t,i,n){return _n(e,t,1-Math.exp(-i*n))}function sc(e,t=1){return t-Math.abs(or(e,t*2)-t)}function rc(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function ac(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function oc(e,t){return e+Math.floor(Math.random()*(t-e+1))}function lc(e,t){return e+Math.random()*(t-e)}function cc(e){return e*(.5-Math.random())}function dc(e){e!==void 0&&(Nr=e);let t=Nr+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hc(e){return e*vn}function uc(e){return e*xn}function fc(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function pc(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function za(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function mc(e,t,i,n,s){const r=Math.cos,a=Math.sin,o=r(i/2),l=a(i/2),c=r((t+n)/2),d=a((t+n)/2),h=r((t-n)/2),u=a((t-n)/2),m=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":e.set(o*d,l*h,l*u,o*c);break;case"YZY":e.set(l*u,o*d,l*h,o*c);break;case"ZXZ":e.set(l*h,l*u,o*d,o*c);break;case"XZX":e.set(o*d,l*v,l*m,o*c);break;case"YXY":e.set(l*m,o*d,l*v,o*c);break;case"ZYZ":e.set(l*v,l*m,o*d,o*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lr(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Va(e,t){if(t.constructor===Float32Array)return e;const i=lr(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Wa(e,t){if(t.constructor===Float32Array)return e;const i=lr(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var gc={DEG2RAD:vn,RAD2DEG:xn,generateUUID:nn,clamp:Be,euclideanModulo:or,mapLinear:tc,inverseLerp:ic,lerp:_n,damp:nc,pingpong:sc,smoothstep:rc,smootherstep:ac,randInt:oc,randFloat:lc,randFloatSpread:cc,seededRandom:dc,degToRad:hc,radToDeg:uc,isPowerOfTwo:fc,ceilPowerOfTwo:pc,floorPowerOfTwo:za,setQuaternionFromProperEuler:mc,normalize:Wa,denormalize:Va},Oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Be(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*n+e.x,this.y=s*n+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ni=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,r,a){let o=i[n+0],l=i[n+1],c=i[n+2],d=i[n+3],h=s[r+0],u=s[r+1],m=s[r+2],v=s[r+3];if(d!==v||o!==h||l!==u||c!==m){let M=o*h+l*u+c*m+d*v;M<0&&(h=-h,u=-u,m=-m,v=-v,M=-M);let p=1-a;if(M<.9995){const f=Math.acos(M),y=Math.sin(f);p=Math.sin(p*f)/y,a=Math.sin(a*f)/y,o=o*p+h*a,l=l*p+u*a,c=c*p+m*a,d=d*p+v*a}else{o=o*p+h*a,l=l*p+u*a,c=c*p+m*a,d=d*p+v*a;const f=1/Math.sqrt(o*o+l*l+c*c+d*d);o*=f,l*=f,c*=f,d*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,r){const a=i[n],o=i[n+1],l=i[n+2],c=i[n+3],d=s[r],h=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+c*d+o*u-l*h,e[t+1]=o*m+c*h+l*d-a*u,e[t+2]=l*m+c*u+a*h-o*d,e[t+3]=c*m-a*d-o*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,r=e._order,a=Math.cos,o=Math.sin,l=a(i/2),c=a(n/2),d=a(s/2),h=o(i/2),u=o(n/2),m=o(s/2);switch(r){case"XYZ":this._x=h*c*d+l*u*m,this._y=l*u*d-h*c*m,this._z=l*c*m+h*u*d,this._w=l*c*d-h*u*m;break;case"YXZ":this._x=h*c*d+l*u*m,this._y=l*u*d-h*c*m,this._z=l*c*m-h*u*d,this._w=l*c*d+h*u*m;break;case"ZXY":this._x=h*c*d-l*u*m,this._y=l*u*d+h*c*m,this._z=l*c*m+h*u*d,this._w=l*c*d-h*u*m;break;case"ZYX":this._x=h*c*d-l*u*m,this._y=l*u*d+h*c*m,this._z=l*c*m-h*u*d,this._w=l*c*d+h*u*m;break;case"YZX":this._x=h*c*d+l*u*m,this._y=l*u*d+h*c*m,this._z=l*c*m-h*u*d,this._w=l*c*d-h*u*m;break;case"XZY":this._x=h*c*d-l*u*m,this._y=l*u*d-h*c*m,this._z=l*c*m+h*u*d,this._w=l*c*d+h*u*m;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10],h=i+a+d;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-n)*u}else if(i>a&&i>d){const u=2*Math.sqrt(1+i-a-d);this._w=(c-o)/u,this._x=.25*u,this._y=(n+r)/u,this._z=(s+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-i-d);this._w=(s-l)/u,this._x=(n+r)/u,this._y=.25*u,this._z=(o+c)/u}else{const u=2*Math.sqrt(1+d-i-a);this._w=(r-n)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Be(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,r=e._w,a=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+r*a+n*l-s*o,this._y=n*c+r*o+s*a-i*l,this._z=s*c+r*l+i*o-n*a,this._w=r*c-i*a-n*o-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,r=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,s=-s,r=-r,a=-a);let o=1-t;if(a<.9995){const l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+i*t,this._y=this._y*o+n*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+n*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ur.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ur.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,r=e.y,a=e.z,o=e.w,l=2*(r*n-a*i),c=2*(a*t-s*n),d=2*(s*i-r*t);return this.x=t+o*l+r*d-a*c,this.y=i+o*c+a*l-s*d,this.z=n+o*d+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,r=t.x,a=t.y,o=t.z;return this.x=n*o-s*a,this.y=s*r-i*o,this.z=i*a-n*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rs.copy(this).projectOnVector(e),this.sub(Rs)}reflect(e){return this.sub(Rs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Be(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rs=new L,Ur=new Ni,De=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,s,r,a,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,r,a,o,l)}set(e,t,i,n,s,r,a,o,l){const c=this.elements;return c[0]=e,c[1]=n,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=i,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,r=i[0],a=i[3],o=i[6],l=i[1],c=i[4],d=i[7],h=i[2],u=i[5],m=i[8],v=n[0],M=n[3],p=n[6],f=n[1],y=n[4],E=n[7],_=n[2],w=n[5],A=n[8];return s[0]=r*v+a*f+o*_,s[3]=r*M+a*y+o*w,s[6]=r*p+a*E+o*A,s[1]=l*v+c*f+d*_,s[4]=l*M+c*y+d*w,s[7]=l*p+c*E+d*A,s[2]=h*v+u*f+m*_,s[5]=h*M+u*y+m*w,s[8]=h*p+u*E+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-i*s*c+i*a*o+n*s*l-n*r*o}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=c*r-a*l,h=a*o-c*s,u=l*s-r*o,m=t*d+i*h+n*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=d*v,e[1]=(n*l-c*i)*v,e[2]=(a*i-n*r)*v,e[3]=h*v,e[4]=(c*t-n*o)*v,e[5]=(n*s-a*t)*v,e[6]=u*v,e[7]=(i*o-l*t)*v,e[8]=(r*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,r,a){const o=Math.cos(s),l=Math.sin(s);return this.set(i*o,i*l,-i*(o*r+l*a)+r+e,-n*l,n*o,-n*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cs.makeScale(e,t)),this}rotate(e){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cs.makeRotation(-e)),this}translate(e,t){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cs=new De,Or=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kr=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vc(){const e={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer==="srgb"&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer==="srgb"&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?hs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],n=[.3127,.329];return e.define({[nr]:{primaries:t,whitePoint:n,transfer:hs,toXYZ:Or,fromXYZ:kr,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:t,whitePoint:n,transfer:us,toXYZ:Or,fromXYZ:kr,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),e}var He=vc();function ci(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ji(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ui,_c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ui===void 0&&(Ui=fs("canvas")),Ui.width=e.width,Ui.height=e.height;const n=Ui.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Ui}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=ci(s[r]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ci(t[i]/255)*255):t[i]=ci(t[i]);return{data:t,width:e.width,height:e.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yc=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yc++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,a=n.length;r<a;r++)n[r].isDataTexture?s.push(Ps(n[r].image)):s.push(Ps(n[r]))}else s=Ps(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ps(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?_c.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var xc=0,Is=new L,$t=class is extends Di{constructor(t=is.DEFAULT_IMAGE,i=is.DEFAULT_MAPPING,n=li,s=li,r=Yt,a=gs,o=os,l=vi,c=is.DEFAULT_ANISOTROPY,d=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xc++}),this.uuid=nn(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Is).x}get height(){return this.source.getSize(Is).y}get depth(){return this.source.getSize(Is).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const n=t[i];if(n===void 0){Ee(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const s=this[i];if(s===void 0){Ee(`Texture.setValues(): property '${i}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[i]=n}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),i||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case tr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case tr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=300;$t.DEFAULT_ANISOTROPY=1;var at=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*n+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const o=e.elements,l=o[0],c=o[4],d=o[8],h=o[1],u=o[5],m=o[9],v=o[2],M=o[6],p=o[10];if(Math.abs(c-h)<.01&&Math.abs(d-v)<.01&&Math.abs(m-M)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+v)<.1&&Math.abs(m+M)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,E=(u+1)/2,_=(p+1)/2,w=(c+h)/4,A=(d+v)/4,g=(m+M)/4;return y>E&&y>_?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=w/i,s=A/i):E>_?E<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(E),i=w/n,s=g/n):_<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(_),i=A/s,n=g/s),this.set(i,n,s,t),this}let f=Math.sqrt((M-m)*(M-m)+(d-v)*(d-v)+(h-c)*(h-c));return Math.abs(f)<.001&&(f=1),this.x=(M-m)/f,this.y=(d-v)/f,this.z=(h-c)/f,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this.w=Be(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this.w=Be(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends Di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];const n=i.count;for(let s=0;s<n;s++)this.textures[s]=new $t({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Mc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xa=class extends $t{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Sc=class extends $t{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},nt=class Ka{static{this.prototype.isMatrix4=!0}constructor(t,i,n,s,r,a,o,l,c,d,h,u,m,v,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,n,s,r,a,o,l,c,d,h,u,m,v,M,p)}set(t,i,n,s,r,a,o,l,c,d,h,u,m,v,M,p){const f=this.elements;return f[0]=t,f[4]=i,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=m,f[7]=v,f[11]=M,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ka().fromArray(this.elements)}copy(t){const i=this.elements,n=t.elements;return i[0]=n[0],i[1]=n[1],i[2]=n[2],i[3]=n[3],i[4]=n[4],i[5]=n[5],i[6]=n[6],i[7]=n[7],i[8]=n[8],i[9]=n[9],i[10]=n[10],i[11]=n[11],i[12]=n[12],i[13]=n[13],i[14]=n[14],i[15]=n[15],this}copyPosition(t){const i=this.elements,n=t.elements;return i[12]=n[12],i[13]=n[13],i[14]=n[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,n){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,i,n){return this.set(t.x,i.x,n.x,0,t.y,i.y,n.y,0,t.z,i.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),a=1/Oi.setFromMatrixColumn(t,2).length();return i[0]=n[0]*s,i[1]=n[1]*s,i[2]=n[2]*s,i[3]=0,i[4]=n[4]*r,i[5]=n[5]*r,i[6]=n[6]*r,i[7]=0,i[8]=n[8]*a,i[9]=n[9]*a,i[10]=n[10]*a,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=a*d,m=a*h,v=o*d,M=o*h;i[0]=l*d,i[4]=-l*h,i[8]=c,i[1]=m+v*c,i[5]=u-M*c,i[9]=-o*l,i[2]=M-u*c,i[6]=v+m*c,i[10]=a*l}else if(t.order==="YXZ"){const u=l*d,m=l*h,v=c*d,M=c*h;i[0]=u+M*o,i[4]=v*o-m,i[8]=a*c,i[1]=a*h,i[5]=a*d,i[9]=-o,i[2]=m*o-v,i[6]=M+u*o,i[10]=a*l}else if(t.order==="ZXY"){const u=l*d,m=l*h,v=c*d,M=c*h;i[0]=u-M*o,i[4]=-a*h,i[8]=v+m*o,i[1]=m+v*o,i[5]=a*d,i[9]=M-u*o,i[2]=-a*c,i[6]=o,i[10]=a*l}else if(t.order==="ZYX"){const u=a*d,m=a*h,v=o*d,M=o*h;i[0]=l*d,i[4]=v*c-m,i[8]=u*c+M,i[1]=l*h,i[5]=M*c+u,i[9]=m*c-v,i[2]=-c,i[6]=o*l,i[10]=a*l}else if(t.order==="YZX"){const u=a*l,m=a*c,v=o*l,M=o*c;i[0]=l*d,i[4]=M-u*h,i[8]=v*h+m,i[1]=h,i[5]=a*d,i[9]=-o*d,i[2]=-c*d,i[6]=m*h+v,i[10]=u-M*h}else if(t.order==="XZY"){const u=a*l,m=a*c,v=o*l,M=o*c;i[0]=l*d,i[4]=-h,i[8]=c*d,i[1]=u*h+M,i[5]=a*d,i[9]=m*h-v,i[2]=v*h-m,i[6]=o*d,i[10]=M*h+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bc,t,Ec)}lookAt(t,i,n){const s=this.elements;return Nt.subVectors(t,i),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),hi.crossVectors(n,Nt),hi.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),hi.crossVectors(n,Nt)),hi.normalize(),In.crossVectors(Nt,hi),s[0]=hi.x,s[4]=In.x,s[8]=Nt.x,s[1]=hi.y,s[5]=In.y,s[9]=Nt.y,s[2]=hi.z,s[6]=In.z,s[10]=Nt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const n=t.elements,s=i.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],m=n[13],v=n[2],M=n[6],p=n[10],f=n[14],y=n[3],E=n[7],_=n[11],w=n[15],A=s[0],g=s[4],b=s[8],R=s[12],O=s[1],I=s[5],k=s[9],K=s[13],D=s[2],z=s[6],Z=s[10],B=s[14],le=s[3],X=s[7],q=s[11],ne=s[15];return r[0]=a*A+o*O+l*D+c*le,r[4]=a*g+o*I+l*z+c*X,r[8]=a*b+o*k+l*Z+c*q,r[12]=a*R+o*K+l*B+c*ne,r[1]=d*A+h*O+u*D+m*le,r[5]=d*g+h*I+u*z+m*X,r[9]=d*b+h*k+u*Z+m*q,r[13]=d*R+h*K+u*B+m*ne,r[2]=v*A+M*O+p*D+f*le,r[6]=v*g+M*I+p*z+f*X,r[10]=v*b+M*k+p*Z+f*q,r[14]=v*R+M*K+p*B+f*ne,r[3]=y*A+E*O+_*D+w*le,r[7]=y*g+E*I+_*z+w*X,r[11]=y*b+E*k+_*Z+w*q,r[15]=y*R+E*K+_*B+w*ne,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],m=t[14],v=t[3],M=t[7],p=t[11],f=t[15],y=l*m-c*u,E=o*m-c*h,_=o*u-l*h,w=a*m-c*d,A=a*u-l*d,g=a*h-o*d;return i*(M*y-p*E+f*_)-n*(v*y-p*w+f*A)+s*(v*E-M*w+f*g)-r*(v*_-M*A+p*g)}determinantAffine(){const t=this.elements,i=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return i*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=i,s[14]=n),this}invert(){const t=this.elements,i=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],m=t[11],v=t[12],M=t[13],p=t[14],f=t[15],y=i*o-n*a,E=i*l-s*a,_=i*c-r*a,w=n*l-s*o,A=n*c-r*o,g=s*c-r*l,b=d*M-h*v,R=d*p-u*v,O=d*f-m*v,I=h*p-u*M,k=h*f-m*M,K=u*f-m*p,D=y*K-E*k+_*I+w*O-A*R+g*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/D;return t[0]=(o*K-l*k+c*I)*z,t[1]=(s*k-n*K-r*I)*z,t[2]=(M*g-p*A+f*w)*z,t[3]=(u*A-h*g-m*w)*z,t[4]=(l*O-a*K-c*R)*z,t[5]=(i*K-s*O+r*R)*z,t[6]=(p*_-v*g-f*E)*z,t[7]=(d*g-u*_+m*E)*z,t[8]=(a*k-o*O+c*b)*z,t[9]=(n*O-i*k-r*b)*z,t[10]=(v*A-M*_+f*y)*z,t[11]=(h*_-d*A-m*y)*z,t[12]=(o*R-a*I-l*b)*z,t[13]=(i*I-n*R+s*b)*z,t[14]=(M*E-v*w-p*y)*z,t[15]=(d*w-h*E+u*y)*z,this}scale(t){const i=this.elements,n=t.x,s=t.y,r=t.z;return i[0]*=n,i[4]*=s,i[8]*=r,i[1]*=n,i[5]*=s,i[9]*=r,i[2]*=n,i[6]*=s,i[10]*=r,i[3]*=n,i[7]*=s,i[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,n,s))}makeTranslation(t,i,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,n,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,i,-n,0,0,n,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),n=Math.sin(t);return this.set(i,0,n,0,0,1,0,0,-n,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),n=Math.sin(t);return this.set(i,-n,0,0,n,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const n=Math.cos(i),s=Math.sin(i),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,i,n){return this.set(t,0,0,0,0,i,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,i,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,i,s,1,0,0,0,0,1),this}compose(t,i,n){const s=this.elements,r=i._x,a=i._y,o=i._z,l=i._w,c=r+r,d=a+a,h=o+o,u=r*c,m=r*d,v=r*h,M=a*d,p=a*h,f=o*h,y=l*c,E=l*d,_=l*h,w=n.x,A=n.y,g=n.z;return s[0]=(1-(M+f))*w,s[1]=(m+_)*w,s[2]=(v-E)*w,s[3]=0,s[4]=(m-_)*A,s[5]=(1-(u+f))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(v+E)*g,s[9]=(p-y)*g,s[10]=(1-(u+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,i,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),i.identity(),this;let a=Oi.set(s[0],s[1],s[2]).length();const o=Oi.set(s[4],s[5],s[6]).length(),l=Oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zt.copy(this);const c=1/a,d=1/o,h=1/l;return zt.elements[0]*=c,zt.elements[1]*=c,zt.elements[2]*=c,zt.elements[4]*=d,zt.elements[5]*=d,zt.elements[6]*=d,zt.elements[8]*=h,zt.elements[9]*=h,zt.elements[10]*=h,i.setFromRotationMatrix(zt),n.x=a,n.y=o,n.z=l,this}makePerspective(t,i,n,s,r,a,o=Ii,l=!1){const c=this.elements,d=2*r/(i-t),h=2*r/(n-s),u=(i+t)/(i-t),m=(n+s)/(n-s);let v,M;if(l)v=r/(a-r),M=a*r/(a-r);else if(o===2e3)v=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===2001)v=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,n,s,r,a,o=Ii,l=!1){const c=this.elements,d=2/(i-t),h=2/(n-s),u=-(i+t)/(i-t),m=-(n+s)/(n-s);let v,M;if(l)v=1/(a-r),M=a/(a-r);else if(o===2e3)v=-2/(a-r),M=-(a+r)/(a-r);else if(o===2001)v=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const i=this.elements,n=t.elements;for(let s=0;s<16;s++)if(i[s]!==n[s])return!1;return!0}fromArray(t,i=0){for(let n=0;n<16;n++)this.elements[n]=t[n+i];return this}toArray(t=[],i=0){const n=this.elements;return t[i]=n[0],t[i+1]=n[1],t[i+2]=n[2],t[i+3]=n[3],t[i+4]=n[4],t[i+5]=n[5],t[i+6]=n[6],t[i+7]=n[7],t[i+8]=n[8],t[i+9]=n[9],t[i+10]=n[10],t[i+11]=n[11],t[i+12]=n[12],t[i+13]=n[13],t[i+14]=n[14],t[i+15]=n[15],t}},Oi=new L,zt=new nt,bc=new L(0,0,0),Ec=new L(1,1,1),hi=new L,In=new L,Nt=new L,Fr=new nt,Br=new Ni,Mn=class qa{constructor(t=0,i=0,n=0,s=qa.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,n,s=this._order){return this._x=t,this._y=i,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],m=s[10];switch(i){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,n){return Fr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fr,i,n)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Br.setFromEuler(this),this.setFromQuaternion(Br,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tc=0,Gr=new L,ki=new Ni,ni=new nt,Ln=new L,an=new L,wc=new L,Ac=new Ni,Hr=new L(1,0,0),zr=new L(0,1,0),Vr=new L(0,0,1),Wr={type:"added"},Rc={type:"removed"},Fi={type:"childadded",child:null},Ls={type:"childremoved",child:null},kt=class ns extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ns.DEFAULT_UP.clone();const t=new L,i=new Mn,n=new Ni,s=new L(1,1,1);function r(){n.setFromEuler(i,!1)}function a(){i.setFromQuaternion(n,void 0,!1)}i._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new De}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=ns.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ns.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ki.setFromAxisAngle(t,i),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,i){return ki.setFromAxisAngle(t,i),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Hr,t)}rotateY(t){return this.rotateOnAxis(zr,t)}rotateZ(t){return this.rotateOnAxis(Vr,t)}translateOnAxis(t,i){return Gr.copy(t).applyQuaternion(this.quaternion),this.position.add(Gr.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Hr,t)}translateY(t){return this.translateOnAxis(zr,t)}translateZ(t){return this.translateOnAxis(Vr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,i,n){t.isVector3?Ln.copy(t):Ln.set(t,i,n);const s=this.parent;this.updateWorldMatrix(!0,!1),an.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(an,Ln,this.up):ni.lookAt(Ln,an,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(ni),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wr),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Rc),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wr),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,i);if(r!==void 0)return r}}getObjectsByProperty(t,i,n=[]){this[t]===i&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,i,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,t,wc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,Ac,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let n=0,s=i.length;n<s;n++)i[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let n=0,s=i.length;n<s;n++)i[n].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=i-r[0]*i-r[4]*n-r[8]*s,r[13]+=n-r[1]*i-r[5]*n-r[9]*s,r[14]+=s-r[2]*i-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let n=0,s=i.length;n<s;n++)i[n].updateMatrixWorld(t)}updateWorldMatrix(t,i,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),i===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const i=t===void 0||typeof t=="string",n={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(i){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),h=a(t.shapes),u=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kt.DEFAULT_UP=new L(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cc={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,r=null;const a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const u of e.hand.values()){const m=t.getJointPose(u,i),v=this._getHandJoint(l,u);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}const c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=c.position.distanceTo(d.position);l.inputState.pinching&&h>.025?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=.015&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cc)))}return a!==null&&(a.visible=n!==null),o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$a={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Dn={h:0,s:0,l:0};function Ns(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<.5?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=He.workingColorSpace){return this.r=e,this.g=t,this.b=i,He.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=He.workingColorSpace){if(e=or(e,1),t=Be(t,0,1),i=Be(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=Ns(r,s,e+1/3),this.g=Ns(r,s,e),this.b=Ns(r,s,e-1/3)}return He.colorSpaceToWorking(this,n),this}setStyle(e,t=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&Ee("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=n[1],a=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ee("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ee("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const i=$a[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ee("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return He.workingToColorSpace(Et.copy(this),e),Math.round(Be(Et.r*255,0,255))*65536+Math.round(Be(Et.g*255,0,255))*256+Math.round(Be(Et.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(Et.copy(this),t);const i=Et.r,n=Et.g,s=Et.b,r=Math.max(i,n,s),a=Math.min(i,n,s);let o,l;const c=(a+r)/2;if(a===r)o=0,l=0;else{const d=r-a;switch(l=c<=.5?d/(r+a):d/(2-r-a),r){case i:o=(n-s)/d+(n<s?6:0);break;case n:o=(s-i)/d+2;break;case s:o=(i-n)/d+4}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Kt){He.workingToColorSpace(Et.copy(this),e);const t=Et.r,i=Et.g,n=Et.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Dn);const i=_n(ui.h,Dn.h,t),n=_n(ui.s,Dn.s,t),s=_n(ui.l,Dn.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new Ve;Ve.NAMES=$a;var Pc=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vt=new L,si=new L,Us=new L,ri=new L,Bi=new L,Gi=new L,Xr=new L,Os=new L,ks=new L,Fs=new L,Bs=new at,Gs=new at,Hs=new at,on=class Yi{constructor(t=new L,i=new L,n=new L){this.a=t,this.b=i,this.c=n}static getNormal(t,i,n,s){s.subVectors(n,i),Vt.subVectors(t,i),s.cross(Vt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,i,n,s,r){Vt.subVectors(s,i),si.subVectors(n,i),Us.subVectors(t,i);const a=Vt.dot(Vt),o=Vt.dot(si),l=Vt.dot(Us),c=si.dot(si),d=si.dot(Us),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,m=(c*l-o*d)*u,v=(a*d-o*l)*u;return r.set(1-m-v,v,m)}static containsPoint(t,i,n,s){return this.getBarycoord(t,i,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,i,n,s,r,a,o,l){return this.getBarycoord(t,i,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(t,i,n,s,r,a){return Bs.setScalar(0),Gs.setScalar(0),Hs.setScalar(0),Bs.fromBufferAttribute(t,i),Gs.fromBufferAttribute(t,n),Hs.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bs,r.x),a.addScaledVector(Gs,r.y),a.addScaledVector(Hs,r.z),a}static isFrontFacing(t,i,n,s){return Vt.subVectors(n,i),si.subVectors(t,i),Vt.cross(si).dot(s)<0}set(t,i,n){return this.a.copy(t),this.b.copy(i),this.c.copy(n),this}setFromPointsAndIndices(t,i,n,s){return this.a.copy(t[i]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,i,n,s){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vt.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Vt.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Yi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,n,s,r){return Yi.getInterpolation(t,this.a,this.b,this.c,i,n,s,r)}containsPoint(t){return Yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const n=this.a,s=this.b,r=this.c;let a,o;Bi.subVectors(s,n),Gi.subVectors(r,n),Os.subVectors(t,n);const l=Bi.dot(Os),c=Gi.dot(Os);if(l<=0&&c<=0)return i.copy(n);ks.subVectors(t,s);const d=Bi.dot(ks),h=Gi.dot(ks);if(d>=0&&h<=d)return i.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),i.copy(n).addScaledVector(Bi,a);Fs.subVectors(t,r);const m=Bi.dot(Fs),v=Gi.dot(Fs);if(v>=0&&m<=v)return i.copy(r);const M=m*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),i.copy(n).addScaledVector(Gi,o);const p=d*v-m*h;if(p<=0&&h-d>=0&&m-v>=0)return Xr.subVectors(r,s),o=(h-d)/(h-d+(m-v)),i.copy(s).addScaledVector(Xr,o);const f=1/(p+M+u);return a=M*f,o=u*f,i.copy(n).addScaledVector(Bi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Wt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Wt):Wt.fromBufferAttribute(s,r),Wt.applyMatrix4(e.matrixWorld),this.expandByPoint(Wt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nn.copy(i.boundingBox)),Nn.applyMatrix4(e.matrixWorld),this.union(Nn)}const n=e.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wt),Wt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ln),Un.subVectors(this.max,ln),Hi.subVectors(e.a,ln),zi.subVectors(e.b,ln),Vi.subVectors(e.c,ln),fi.subVectors(zi,Hi),pi.subVectors(Vi,zi),bi.subVectors(Hi,Vi);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-bi.z,bi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,bi.z,0,-bi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-bi.y,bi.x,0];return!zs(t,Hi,zi,Vi,Un)||(t=[1,0,0,0,1,0,0,0,1],!zs(t,Hi,zi,Vi,Un))?!1:(On.crossVectors(fi,pi),t=[On.x,On.y,On.z],zs(t,Hi,zi,Vi,Un))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new L,new L,new L,new L,new L,new L,new L,new L],Wt=new L,Nn=new bn,Hi=new L,zi=new L,Vi=new L,fi=new L,pi=new L,bi=new L,ln=new L,Un=new L,On=new L,Ei=new L;function zs(e,t,i,n,s){for(let r=0,a=e.length-3;r<=a;r+=3){Ei.fromArray(e,r);const o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=i.dot(Ei),d=n.dot(Ei);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var ct=new L,kn=new Oe,Ic=0,Ci=class extends Di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ic++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$l,this.updateRanges=[],this.gpuType=vs,this.version=0,this._normalizationScale=e!==void 0?lr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix3(e),this.setXY(t,kn.x,kn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Va(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wa(e,this.array)}},Za=class extends Ci{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ja=class extends Ci{constructor(e,t,i){super(new Uint32Array(e),t,i)}},qe=class extends Ci{constructor(e,t,i){super(new Float32Array(e),t,i)}},Lc=new bn,cn=new L,Vs=new L,_s=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Lc.setFromPoints(e).getCenter(i);let n=0;for(let s=0,r=e.length;s<r;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cn.subVectors(e,this.center);const t=cn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(cn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cn.copy(e.center).add(Vs)),this.expandByPoint(cn.copy(e.center).sub(Vs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dc=0,Ft=new nt,Ws=new kt,Wi=new L,Ut=new bn,dn=new bn,ft=new L,_t=class Ja extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zl(t)?ja:Za)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,n=0){this.groups.push({start:t,count:i,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new De().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ft.makeRotationFromQuaternion(t),this.applyMatrix4(Ft),this}rotateX(t){return Ft.makeRotationX(t),this.applyMatrix4(Ft),this}rotateY(t){return Ft.makeRotationY(t),this.applyMatrix4(Ft),this}rotateZ(t){return Ft.makeRotationZ(t),this.applyMatrix4(Ft),this}translate(t,i,n){return Ft.makeTranslation(t,i,n),this.applyMatrix4(Ft),this}scale(t,i,n){return Ft.makeScale(t,i,n),this.applyMatrix4(Ft),this}lookAt(t){return Ws.lookAt(t),Ws.updateMatrix(),this.applyMatrix4(Ws.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{const n=Math.min(t.length,i.count);for(let s=0;s<n;s++){const r=t[s];i.setXYZ(s,r.x,r.y,r.z||0)}t.length>i.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){const r=i[n];Ut.setFromBufferAttribute(r),this.morphTargetsRelative?(ft.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(ft),ft.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(ft)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Ut.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){const o=i[r];dn.setFromBufferAttribute(o),this.morphTargetsRelative?(ft.addVectors(Ut.min,dn.min),Ut.expandByPoint(ft),ft.addVectors(Ut.max,dn.max),Ut.expandByPoint(ft)):(Ut.expandByPoint(dn.min),Ut.expandByPoint(dn.max))}Ut.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ft.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ft));if(i)for(let r=0,a=i.length;r<a;r++){const o=i[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)ft.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(t,c),ft.add(Wi)),s=Math.max(s,n.distanceToSquared(ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=i.position,s=i.normal,r=i.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ci(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new L,l[R]=new L;const d=new L,h=new L,u=new L,m=new Oe,v=new Oe,M=new Oe,p=new L,f=new L;function y(R,O,I){c[R]=c[O]=c[I]=1,d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,O),u.fromBufferAttribute(n,I),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,O),M.fromBufferAttribute(r,I),h.sub(d),u.sub(d),v.sub(m),M.sub(m);const k=1/(v.x*M.y-M.x*v.y);isFinite(k)&&(p.copy(h).multiplyScalar(M.y).addScaledVector(u,-v.y).multiplyScalar(k),f.copy(u).multiplyScalar(v.x).addScaledVector(h,-M.x).multiplyScalar(k),o[R].add(p),o[O].add(p),o[I].add(p),l[R].add(f),l[O].add(f),l[I].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,O=E.length;R<O;++R){const I=E[R],k=I.start,K=I.count;for(let D=k,z=k+K;D<z;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const _=new L,w=new L,A=new L,g=new L;function b(R){A.fromBufferAttribute(s,R),g.copy(A);const O=o[R];_.copy(O),_.sub(A.multiplyScalar(A.dot(O))).normalize(),w.crossVectors(g,O);const I=w.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,I)}for(let R=0,O=n.count;R<O;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==i.count)n=new Ci(new Float32Array(i.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,d=new L,h=new L;if(t)for(let u=0,m=t.count;u<m;u+=3){const v=t.getX(u+0),M=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(i,v),r.fromBufferAttribute(i,M),a.fromBufferAttribute(i,p),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=i.count;u<m;u+=3)s.fromBufferAttribute(i,u+0),r.fromBufferAttribute(i,u+1),a.fromBufferAttribute(i,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,n=t.count;i<n;i++)ft.fromBufferAttribute(t,i),ft.normalize(),t.setXYZ(i,ft.x,ft.y,ft.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let m=0,v=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*d;for(let f=0;f<d;f++)u[v++]=c[m++]}return new Ci(u,d,h)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ja,n=this.index.array,s=this.attributes;for(const o in s){const l=t(s[o],n);i.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){const u=t(c[d],n);l.push(u)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const m=c[h];d.push(m.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(i))}const r=t.morphAttributes;for(const c in r){const d=[],h=r[c];for(let u=0,m=h.length;u<m;u++)d.push(h[u].clone(i));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xs=new L,Nc=new L,Uc=new De,gi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Xs.subVectors(i,t).cross(Nc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(Xs),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Uc.getNormalMatrix(e),n=this.coplanarPoint(Xs).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Oc=0,En=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oc++}),this.uuid=nn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ee(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ee(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const a in s){const o=s[a];delete o.metadata,r.push(o)}return r}if(t){const s=n(e.textures),r=n(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new gi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},oi=new L,Ks=new L,Fn=new L,Bn=new L,Qa=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ks.copy(e).add(t).multiplyScalar(.5),Fn.copy(t).sub(e).normalize(),Bn.copy(this.origin).sub(Ks);const s=e.distanceTo(t)*.5,r=-this.direction.dot(Fn),a=Bn.dot(this.direction),o=-Bn.dot(Fn),l=Bn.lengthSq(),c=Math.abs(1-r*r);let d,h,u,m;if(c>0)if(d=r*o-a,h=r*a-o,m=s*c,d>=0)if(h>=-m)if(h<=m){const v=1/c;d*=v,h*=v,u=d*(d+r*h+2*a)+h*(r*d+h+2*o)+l}else h=s,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*o)+l;else h=-s,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*o)+l;else h<=-m?(d=Math.max(0,-(-r*s+a)),h=d>0?-s:Math.min(Math.max(-s,-o),s),u=-d*d+h*(h+2*o)+l):h<=m?(d=0,h=Math.min(Math.max(-s,-o),s),u=h*(h+2*o)+l):(d=Math.max(0,-(r*s+a)),h=d>0?s:Math.min(Math.max(-s,-o),s),u=-d*d+h*(h+2*o)+l);else h=r>0?-s:s,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Ks).addScaledVector(Fn,h),u}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);const i=oi.dot(this.direction),n=oi.dot(oi)-i*i,s=e.radius*e.radius;if(n>s)return null;const r=Math.sqrt(s-n),a=i-r,o=i+r;return o<0?null:a<0?this.at(o,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,r,a,o;const l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,n=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,n=(e.min.x-h.x)*l),c>=0?(s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),d>=0?(a=(e.min.z-h.z)*d,o=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,o=(e.min.z-h.z)*d),i>o||a>n)||((a>i||i!==i)&&(i=a),(o<n||n!==n)&&(n=o),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,i,n,s){const r=this.origin,a=this.direction,o=a.x,l=a.y,c=a.z,d=e.x-r.x,h=e.y-r.y,u=e.z-r.z,m=t.x-r.x,v=t.y-r.y,M=t.z-r.z,p=i.x-r.x,f=i.y-r.y,y=i.z-r.z,E=Math.abs(o),_=Math.abs(l),w=Math.abs(c);let A,g,b,R,O,I,k,K,D,z,Z,B;if(E>=_&&E>=w?(b=o,I=d,D=m,B=p,o>=0?(A=l,g=c,R=h,O=u,k=v,K=M,z=f,Z=y):(A=c,g=l,R=u,O=h,k=M,K=v,z=y,Z=f)):_>=w?(b=l,I=h,D=v,B=f,l>=0?(A=c,g=o,R=u,O=d,k=M,K=m,z=y,Z=p):(A=o,g=c,R=d,O=u,k=m,K=M,z=p,Z=y)):(b=c,I=u,D=M,B=y,c>=0?(A=o,g=l,R=d,O=h,k=m,K=v,z=p,Z=f):(A=l,g=o,R=h,O=d,k=v,K=m,z=f,Z=p)),b===0)return null;const le=A/b,X=g/b,q=1/b,ne=R-le*I,Ce=O-X*I,Y=k-le*D,te=K-X*D,_e=z-le*B,be=Z-X*B,Te=_e*te-be*Y,de=ne*be-Ce*_e,Ue=Y*Ce-te*ne;if(n){if(Te<0||de<0||Ue<0)return null}else if((Te<0||de<0||Ue<0)&&(Te>0||de>0||Ue>0))return null;const Xe=Te+de+Ue;if(Xe===0)return null;const we=q*(Te*I+de*D+Ue*B);return(Xe>0?we<0:we>0)?null:this.at(we/Xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kr=new nt,Ti=new Qa,Gn=new _s,qr=new L,Hn=new L,zn=new L,Vn=new L,qs=new L,Wn=new L,Yr=new L,Xn=new L,Fe=class extends kt{constructor(e=new _t,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){const r=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=n}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const a=this.morphTargetInfluences;if(s&&a){Wn.set(0,0,0);for(let o=0,l=s.length;o<l;o++){const c=a[o],d=s[o];c!==0&&(qs.fromBufferAttribute(d,e),r?Wn.addScaledVector(qs,c):Wn.addScaledVector(qs.sub(t),c))}t.add(Wn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gn.copy(i.boundingSphere),Gn.applyMatrix4(s),Ti.copy(e.ray).recast(e.near),!(Gn.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Gn,qr)===null||Ti.origin.distanceToSquared(qr)>(e.far-e.near)**2))&&(Kr.copy(s).invert(),Ti.copy(e.ray).applyMatrix4(Kr),!(i.boundingBox!==null&&Ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,i){let n;const s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,h=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=h.length;m<v;m++){const M=h[m],p=r[M.materialIndex],f=Math.max(M.start,u.start),y=Math.min(a.count,Math.min(M.start+M.count,u.start+u.count));for(let E=f,_=y;E<_;E+=3){const w=a.getX(E),A=a.getX(E+1),g=a.getX(E+2);n=Kn(this,p,e,i,l,c,d,w,A,g),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=M.materialIndex,t.push(n))}}else{const m=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let M=m,p=v;M<p;M+=3){const f=a.getX(M),y=a.getX(M+1),E=a.getX(M+2);n=Kn(this,r,e,i,l,c,d,f,y,E),n&&(n.faceIndex=Math.floor(M/3),t.push(n))}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,v=h.length;m<v;m++){const M=h[m],p=r[M.materialIndex],f=Math.max(M.start,u.start),y=Math.min(o.count,Math.min(M.start+M.count,u.start+u.count));for(let E=f,_=y;E<_;E+=3){const w=E,A=E+1,g=E+2;n=Kn(this,p,e,i,l,c,d,w,A,g),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=M.materialIndex,t.push(n))}}else{const m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let M=m,p=v;M<p;M+=3){const f=M,y=M+1,E=M+2;n=Kn(this,r,e,i,l,c,d,f,y,E),n&&(n.faceIndex=Math.floor(M/3),t.push(n))}}}};function kc(e,t,i,n,s,r,a,o){let l;if(t.side===1?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===0,o),l===null)return null;Xn.copy(o),Xn.applyMatrix4(e.matrixWorld);const c=i.ray.origin.distanceTo(Xn);return c<i.near||c>i.far?null:{distance:c,point:Xn.clone(),object:e}}function Kn(e,t,i,n,s,r,a,o,l,c){e.getVertexPosition(o,Hn),e.getVertexPosition(l,zn),e.getVertexPosition(c,Vn);const d=kc(e,t,i,n,Hn,zn,Vn,Yr);if(d){const h=new L;on.getBarycoord(Yr,Hn,zn,Vn,h),s&&(d.uv=on.getInterpolatedAttribute(s,o,l,c,h,new Oe)),r&&(d.uv1=on.getInterpolatedAttribute(r,o,l,c,h,new Oe)),a&&(d.normal=on.getInterpolatedAttribute(a,o,l,c,h,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new L,materialIndex:0};on.getNormal(Hn,zn,Vn,u.normal),d.face=u,d.barycoord=h}return d}var Fc=class extends $t{constructor(e=null,t=1,i=1,n,s,r,a,o,l=Rt,c=Rt,d,h){super(null,r,a,o,l,c,n,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wi=new _s,Bc=new Oe(.5,.5),qn=new L,Sn=class{constructor(e=new gi,t=new gi,i=new gi,n=new gi,s=new gi,r=new gi){this.planes=[e,t,i,n,s,r]}set(e,t,i,n,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],h=s[6],u=s[7],m=s[8],v=s[9],M=s[10],p=s[11],f=s[12],y=s[13],E=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,p-m,_-f).normalize(),n[1].setComponents(l+r,u+c,p+m,_+f).normalize(),n[2].setComponents(l+a,u+d,p+v,_+y).normalize(),n[3].setComponents(l-a,u-d,p-v,_-y).normalize(),i)n[4].setComponents(o,h,M,E).normalize(),n[5].setComponents(l-o,u-h,p-M,_-E).normalize();else if(n[4].setComponents(l-o,u-h,p-M,_-E).normalize(),t===2e3)n[5].setComponents(l+o,u+h,p+M,_+E).normalize();else if(t===2001)n[5].setComponents(o,h,M,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);const t=Bc.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(qn.x=n.normal.x>0?e.max.x:e.min.x,qn.y=n.normal.y>0?e.max.y:e.min.y,qn.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(qn)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$r=new nt,Gc=class eo{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,n=this._frustums;for(let s=0;s<i.length;s++){const r=i[s];$r.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Sn),n[s].setFromProjectionMatrix($r,r.coordinateSystem,r.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)i[s]===void 0&&(i[s]=new Sn),i[s].copy(n[s]);return this._count=t._count,this}clone(){return new eo().copy(this)}},ji=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ps=new L,ms=new L,Zr=new nt,hn=new Qa,Yn=new _s,Ys=new L,jr=new L,ss=class extends kt{constructor(e=new _t,t=new ji){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)ps.fromBufferAttribute(t,n-1),ms.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ps.distanceTo(ms);e.setAttribute("lineDistance",new qe(i,1))}else Ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yn.copy(i.boundingSphere),Yn.applyMatrix4(n),Yn.radius+=s,e.ray.intersectsSphere(Yn)===!1)return;Zr.copy(n).invert(),hn.copy(e.ray).applyMatrix4(Zr);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let m=h,v=u-1;m<v;m+=l){const M=c.getX(m),p=c.getX(m+1),f=$n(this,e,hn,o,M,p,m);f&&t.push(f)}if(this.isLineLoop){const m=c.getX(u-1),v=c.getX(h),M=$n(this,e,hn,o,m,v,u-1);M&&t.push(M)}}else{const h=Math.max(0,r.start),u=Math.min(d.count,r.start+r.count);for(let m=h,v=u-1;m<v;m+=l){const M=$n(this,e,hn,o,m,m+1,m);M&&t.push(M)}if(this.isLineLoop){const m=$n(this,e,hn,o,u-1,h,u-1);m&&t.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){const r=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=n}}}}};function $n(e,t,i,n,s,r,a){const o=e.geometry.attributes.position;if(ps.fromBufferAttribute(o,s),ms.fromBufferAttribute(o,r),i.distanceSqToSegment(ps,ms,Ys,jr)>n)return;Ys.applyMatrix4(e.matrixWorld);const l=t.ray.origin.distanceTo(Ys);if(!(l<t.near||l>t.far))return{distance:l,point:jr.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var Jr=new L,Qr=new L,to=class extends ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)Jr.fromBufferAttribute(t,n),Qr.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Jr.distanceTo(Qr);e.setAttribute("lineDistance",new qe(i,1))}else Ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},io=class extends $t{constructor(e=[],t=301,i,n,s,r,a,o,l,c){super(e,t,i,n,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},en=class extends $t{constructor(e,t,i=Pi,n,s,r,a=Rt,o=Rt,l,c=yn,d=1){if(c!==1026&&c!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},n,s,r,a,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},no=class extends en{constructor(e,t=Pi,i=301,n,s,r=Rt,a=Rt,o,l=yn){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,n,s,r,a,o,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},so=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ri=class ro extends _t{constructor(t=1,i=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],h=[];let u=0,m=0;v("z","y","x",-1,-1,n,i,t,a,r,0),v("z","y","x",1,-1,n,i,-t,a,r,1),v("x","z","y",1,1,t,n,i,s,a,2),v("x","z","y",1,-1,t,n,-i,s,a,3),v("x","y","z",1,-1,t,i,n,s,r,4),v("x","y","z",-1,-1,t,i,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(h,2));function v(M,p,f,y,E,_,w,A,g,b,R){const O=_/g,I=w/b,k=_/2,K=w/2,D=A/2,z=g+1,Z=b+1;let B=0,le=0;const X=new L;for(let q=0;q<Z;q++){const ne=q*I-K;for(let Ce=0;Ce<z;Ce++)X[M]=(Ce*O-k)*y,X[p]=ne*E,X[f]=D,c.push(X.x,X.y,X.z),X[M]=0,X[p]=0,X[f]=A>0?1:-1,d.push(X.x,X.y,X.z),h.push(Ce/g),h.push(1-q/b),B+=1}for(let q=0;q<b;q++)for(let ne=0;ne<g;ne++){const Ce=u+ne+z*q,Y=u+ne+z*(q+1),te=u+(ne+1)+z*(q+1),_e=u+(ne+1)+z*q;l.push(Ce,Y,_e),l.push(Y,te,_e),le+=6}o.addGroup(m,le,R),m+=le,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ro(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$s=class ao extends _t{constructor(t=1,i=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:n,thetaLength:s},i=Math.max(3,i);const r=[],a=[],o=[],l=[],c=new L,d=new Oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=i;h++,u+=3){const m=n+h/i*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/t+1)/2,d.y=(a[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=i;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ao(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$i=class oo extends _t{constructor(t=1,i=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],h=[],u=[],m=[];let v=0;const M=[],p=n/2;let f=0;y(),a===!1&&(t>0&&E(!0),i>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(m,2));function y(){const _=new L,w=new L;let A=0;const g=(i-t)/n;for(let b=0;b<=r;b++){const R=[],O=b/r,I=O*(i-t)+t;for(let k=0;k<=s;k++){const K=k/s,D=K*l+o,z=Math.sin(D),Z=Math.cos(D);w.x=I*z,w.y=-O*n+p,w.z=I*Z,h.push(w.x,w.y,w.z),_.set(z,g,Z).normalize(),u.push(_.x,_.y,_.z),m.push(K,1-O),R.push(v++)}M.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){const O=M[R][b],I=M[R+1][b],k=M[R+1][b+1],K=M[R][b+1];(t>0||R!==0)&&(d.push(O,I,K),A+=3),(i>0||R!==r-1)&&(d.push(I,k,K),A+=3)}c.addGroup(f,A,0),f+=A}function E(_){const w=v,A=new Oe,g=new L;let b=0;const R=_===!0?t:i,O=_===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,p*O,0),u.push(0,O,0),m.push(.5,.5),v++;const I=v;for(let k=0;k<=s;k++){const K=k/s*l+o,D=Math.cos(K),z=Math.sin(K);g.x=R*z,g.y=p*O,g.z=R*D,h.push(g.x,g.y,g.z),u.push(0,O,0),A.x=D*.5+.5,A.y=z*.5*O+.5,m.push(A.x,A.y),v++}for(let k=0;k<s;k++){const K=w+k,D=I+k;_===!0?d.push(D,D+1,K):d.push(D+1,D,K),b+=3}c.addGroup(f,b,_===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oo(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class lo extends $i{constructor(t=1,i=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,i,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new lo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ys=class co extends _t{constructor(t=[],i=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:n,detail:s};const r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const E=new L,_=new L,w=new L;for(let A=0;A<i.length;A+=3)m(i[A+0],E),m(i[A+1],_),m(i[A+2],w),l(E,_,w,y)}function l(y,E,_,w){const A=w+1,g=[];for(let b=0;b<=A;b++){g[b]=[];const R=y.clone().lerp(_,b/A),O=E.clone().lerp(_,b/A),I=A-b;for(let k=0;k<=I;k++)k===0&&b===A?g[b][k]=R:g[b][k]=R.clone().lerp(O,k/I)}for(let b=0;b<A;b++)for(let R=0;R<2*(A-b)-1;R++){const O=Math.floor(R/2);R%2===0?(u(g[b][O+1]),u(g[b+1][O]),u(g[b][O])):(u(g[b][O+1]),u(g[b+1][O+1]),u(g[b+1][O]))}}function c(y){const E=new L;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(y),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function d(){const y=new L;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];const _=p(y)/2/Math.PI+.5,w=f(y)/Math.PI+.5;a.push(_,1-w)}v(),h()}function h(){for(let y=0;y<a.length;y+=6){const E=a[y+0],_=a[y+2],w=a[y+4];Math.max(E,_,w)>.9&&Math.min(E,_,w)<.1&&(E<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function m(y,E){const _=y*3;E.x=t[_+0],E.y=t[_+1],E.z=t[_+2]}function v(){const y=new L,E=new L,_=new L,w=new L,A=new Oe,g=new Oe,b=new Oe;for(let R=0,O=0;R<r.length;R+=9,O+=6){y.set(r[R+0],r[R+1],r[R+2]),E.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),A.set(a[O+0],a[O+1]),g.set(a[O+2],a[O+3]),b.set(a[O+4],a[O+5]),w.copy(y).add(E).add(_).divideScalar(3);const I=p(w);M(A,O+0,y,I),M(g,O+2,E,I),M(b,O+4,_,I)}}function M(y,E,_,w){w<0&&y.x===1&&(a[E]=y.x-1),_.x===0&&_.z===0&&(a[E]=w/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new co(t.vertices,t.indices,t.radius,t.detail)}},Hc=class ho extends ys{constructor(t=1,i=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s];super(r,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new ho(t.radius,t.detail)}},ta=class uo extends ys{constructor(t=1,i=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(s,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new uo(t.radius,t.detail)}},un=class fo extends ys{constructor(t=1,i=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new fo(t.radius,t.detail)}},po=class mo extends _t{constructor(t=1,i=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:n,heightSegments:s};const r=t/2,a=i/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=t/o,u=i/l,m=[],v=[],M=[],p=[];for(let f=0;f<d;f++){const y=f*u-a;for(let E=0;E<c;E++){const _=E*h-r;v.push(_,-y,0),M.push(0,0,1),p.push(E/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const E=y+c*f,_=y+c*(f+1),w=y+1+c*(f+1),A=y+1+c*f;m.push(E,_,A),m.push(_,w,A)}this.setIndex(m),this.setAttribute("position",new qe(v,3)),this.setAttribute("normal",new qe(M,3)),this.setAttribute("uv",new qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mo(t.width,t.height,t.widthSegments,t.heightSegments)}},zc=class go extends _t{constructor(t=.5,i=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let h=t;const u=(i-t)/s,m=new L,v=new Oe;for(let M=0;M<=s;M++){for(let p=0;p<=n;p++){const f=r+p/n*a;m.x=h*Math.cos(f),m.y=h*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/i+1)/2,v.y=(m.y/i+1)/2,d.push(v.x,v.y)}h+=u}for(let M=0;M<s;M++){const p=M*(n+1);for(let f=0;f<n;f++){const y=f+p,E=y,_=y+n+1,w=y+n+2,A=y+1;o.push(E,_,A),o.push(_,w,A)}}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ia=class vo extends _t{constructor(t=1,i=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},i=Math.max(3,Math.floor(i)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],h=new L,u=new L,m=[],v=[],M=[],p=[];for(let f=0;f<=n;f++){const y=[],E=f/n,_=a+E*o,w=t*Math.cos(_),A=Math.sqrt(t*t-w*w);let g=0;f===0&&a===0?g=.5/i:f===n&&l===Math.PI&&(g=-.5/i);for(let b=0;b<=i;b++){const R=b/i,O=s+R*r;h.x=-A*Math.cos(O),h.y=w,h.z=A*Math.sin(O),v.push(h.x,h.y,h.z),u.copy(h).normalize(),M.push(u.x,u.y,u.z),p.push(R+g,1-E),y.push(c++)}d.push(y)}for(let f=0;f<n;f++)for(let y=0;y<i;y++){const E=d[f][y+1],_=d[f][y],w=d[f+1][y],A=d[f+1][y+1];(f!==0||a>0)&&m.push(E,_,A),(f!==n-1||l<Math.PI)&&m.push(_,w,A)}this.setIndex(m),this.setAttribute("position",new qe(v,3)),this.setAttribute("normal",new qe(M,3)),this.setAttribute("uv",new qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},na=class _o extends ys{constructor(t=1,i=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new _o(t.radius,t.detail)}},fn=class yo extends _t{constructor(t=1,i=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],h=[],u=new L,m=new L,v=new L;for(let M=0;M<=n;M++){const p=a+M/n*o;for(let f=0;f<=s;f++){const y=f/s*r;m.x=(t+i*Math.cos(p))*Math.cos(y),m.y=(t+i*Math.cos(p))*Math.sin(y),m.z=i*Math.sin(p),c.push(m.x,m.y,m.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),v.subVectors(m,u).normalize(),d.push(v.x,v.y,v.z),h.push(f/s),h.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){const f=(s+1)*M+p-1,y=(s+1)*(M-1)+p-1,E=(s+1)*(M-1)+p,_=(s+1)*M+p;l.push(f,y,_),l.push(y,E,_)}this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function tn(e){const t={};for(const i in e){t[i]={};for(const n in e[i]){const s=e[i][n];if(sa(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][n]=null):t[i][n]=s.clone();else if(Array.isArray(s))if(sa(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[i][n]=r}else t[i][n]=s.slice();else t[i][n]=s}}return t}function At(e){const t={};for(let i=0;i<e.length;i++){const n=tn(e[i]);for(const s in n)t[s]=n[s]}return t}function sa(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Vc(e){const t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function xo(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:He.workingColorSpace}var Wc={clone:tn,merge:At},Xc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xc,this.fragmentShader=Kc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tn(e.uniforms),this.uniformsGroups=Vc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(n.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new at().fromArray(n.value);break;case"m3":this.uniforms[i].value=new De().fromArray(n.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qc=class extends Li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yc=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Zn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Tn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let r;t:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=t[++i],e<n)break e}r=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(i=2,s=a);for(let o=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(n=s,s=t[--i-1],e>=s)break e}r=i,i=0;break t}break i}for(;i<r;){const a=i+r>>>1;e<t[a]?r=a:i=a+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let r=0;r!==n;++r)t[r]=i[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zc=class extends Tn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cr,endingEnd:Cr}}intervalChanged_(e,t,i){const n=this.parameterPositions;let s=e-2,r=e+1,a=n[s],o=n[r];if(a===void 0)switch(this.getSettings_().endingStart){case Pr:s=e,a=2*t-i;break;case Ir:s=n.length-2,a=t+n[s]-n[s+1];break;default:s=e,a=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Pr:r=e,o=2*i-t;break;case Ir:r=1,o=i+n[1]-n[0];break;default:r=e-1,o=t}const l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-i),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,m=(i-t)/(n-t),v=m*m,M=v*m,p=-h*M+2*h*v-h*m,f=(1+h)*M+(-1.5-2*h)*v+(-.5+h)*m+1,y=(-1-u)*M+(1.5+u)*v+.5*m,E=u*M-u*v;for(let _=0;_!==a;++_)s[_]=p*r[c+_]+f*r[l+_]+y*r[o+_]+E*r[d+_];return s}},jc=class extends Tn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(i-t)/(n-t),d=1-c;for(let h=0;h!==a;++h)s[h]=r[l+h]*d+r[o+h]*c;return s}},Jc=class extends Tn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Qc=class extends Tn{interpolate_(e,t,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,d=this.outTangents;if(!c||!d){const m=(i-t)/(n-t),v=1-m;for(let M=0;M!==a;++M)s[M]=r[l+M]*v+r[o+M]*m;return s}const h=a*2,u=e-1;for(let m=0;m!==a;++m){const v=r[l+m],M=r[o+m],p=u*h+m*2,f=d[p],y=d[p+1],E=e*h+m*2,_=c[E],w=c[E+1],A=td(i,t,f,_,n);s[m]=Mo(A,v,y,w,M)}return s}};function Mo(e,t,i,n,s){const r=1-e;return r*r*r*t+3*r*r*e*i+3*r*e*e*n+e*e*e*s}function ed(e,t,i,n,s){const r=1-e;return 3*r*r*(i-t)+6*r*e*(n-i)+3*e*e*(s-n)}function td(e,t,i,n,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){const o=Mo(r,t,i,n,s)-e;if(Math.abs(o)<1e-10)break;const l=ed(r,t,i,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xi(t,this.TimeBufferType),this.values=Xi(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xi(e.times,Array),values:Xi(e.values,Array)};const n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Zn(e.settings)&&(i.settings={inTangents:Xi(e.settings.inTangents,Array),outTangents:Xi(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Qc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case ir:t=this.InterpolantFactoryMethodLinear;break;case ws:t=this.InterpolantFactoryMethodSmooth;break;case Rr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ee("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return ir;case this.InterpolantFactoryMethodSmooth:return ws;case this.InterpolantFactoryMethodBezier:return Rr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Zn(this.settings)&&(ra(this.settings.inTangents,e),ra(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Zn(this.settings)&&(aa(this.settings.inTangents,e),aa(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,n=i.length;let s=0,r=n-1;for(;s!==n&&i[s]<e;)++s;for(;r!==-1&&i[r]>t;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);const a=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,n=this.values,s=i.length;s===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){const o=i[a];if(typeof o=="number"&&isNaN(o)){Pe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Pe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(n!==void 0&&jl(n))for(let a=0,o=n.length;a!==o;++a){const l=n[a];if(isNaN(l)){Pe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ws,s=e.length-1;let r=1;for(let a=1;a<s;++a){let o=!1;const l=e[a];if(l!==e[a+1]&&(a!==1||l!==e[0]))if(n)o=!0;else{const c=a*i,d=c-i,h=c+i;for(let u=0;u!==i;++u){const m=t[c+u];if(m!==t[d+u]||m!==t[h+u]){o=!0;break}}}if(o){if(a!==r){e[r]=e[a];const c=a*i,d=r*i;for(let h=0;h!==i;++h)t[d+h]=t[c+h]}++r}}if(s>0){e[r]=e[s];for(let a=s*i,o=r*i,l=0;l!==i;++l)t[o+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,Zn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ra(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]+=t}function aa(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=ir;var wn=class extends ei{constructor(e,t,i){super(e,t,i)}};wn.prototype.ValueTypeName="bool";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=ds;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var id=class extends ei{constructor(e,t,i,n){super(e,t,i,n)}};id.prototype.ValueTypeName="color";var nd=class extends ei{constructor(e,t,i,n){super(e,t,i,n)}};nd.prototype.ValueTypeName="number";var sd=class extends Tn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(i-t)/(n-t);let l=e*a;for(let c=l+a;l!==c;l+=4)Ni.slerpFlat(s,0,r,l-a,r,l,o);return s}},So=class extends ei{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new sd(this.times,this.values,this.getValueSize(),e)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;var An=class extends ei{constructor(e,t,i){super(e,t,i)}};An.prototype.ValueTypeName="string";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=ds;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var rd=class extends ei{constructor(e,t,i,n){super(e,t,i,n)}};rd.prototype.ValueTypeName="vector";var ad=class{constructor(e,t,i){const n=this;let s=!1,r=0,a=0,o;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,s===!1&&n.onStart!==void 0&&n.onStart(c,r,a),s=!0},this.itemEnd=function(c){r++,n.onProgress!==void 0&&n.onProgress(c,r,a),r===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){const d=l.indexOf(c);return d!==-1&&l.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=l.length;d<h;d+=2){const u=l[d],m=l[d+1];if(u.global&&(u.lastIndex=0),u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},od=new ad,ld=class{constructor(e){this.manager=e!==void 0?e:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ld.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zs=new nt,oa=new L,la=new L,cd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sn,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;oa.setFromMatrixPosition(e.matrixWorld),t.position.copy(oa),la.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(la),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Zs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Zs,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,r=n?n.z/s.x:1,a=n?n.w/s.y:1,o=n?n.x/s.x:0,l=n?n.y/s.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Zs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jn=new L,Jn=new Ni,Zt=new L,Eo=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jn,Jn,Zt),Zt.x===1&&Zt.y===1&&Zt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jn,Jn,Zt.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(jn,Jn,Zt),Zt.x===1&&Zt.y===1&&Zt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jn,Jn,Zt.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mi=new L,ca=new Oe,da=new Oe,qt=class extends Eo{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xn*2*Math.atan(Math.tan(vn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,ca,da),t.subVectors(da,ca)}setViewOffset(e,t,i,n,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vn*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const o=r.fullWidth,l=r.fullHeight;s+=r.offsetX*n/o,t-=r.offsetY*i/l,n*=r.width/o,i*=r.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},To=class extends Eo{constructor(e=-1,t=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,r=i+e,a=n+t,o=n-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dd=class extends cd{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hd=class extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new dd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ud=class extends bo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Ki=-90,qi=1,sr=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new qt(Ki,qi,e,t);n.layers=this.layers,this.add(n);const s=new qt(Ki,qi,e,t);s.layers=this.layers,this.add(s);const r=new qt(Ki,qi,e,t);r.layers=this.layers,this.add(r);const a=new qt(Ki,qi,e,t);a.layers=this.layers,this.add(a);const o=new qt(Ki,qi,e,t);o.layers=this.layers,this.add(o);const l=new qt(Ki,qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,r,a,o]=t;for(const l of t)this.remove(l);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,o,l,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,n),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,n),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,n),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,h,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},fd=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pd="\\[\\]\\.:\\/",md=new RegExp("[\\[\\]\\.:\\/]","g"),dr="[^\\[\\]\\.:\\/]",gd="[^"+pd.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",dr),_d=/(WCOD+)?/.source.replace("WCOD",gd),yd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dr),xd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dr),Md=new RegExp("^"+vd+_d+yd+xd+"$"),Sd=["material","materials","bones","map"],bd=class{constructor(e,t,i){const n=i||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},it=class Zi{constructor(t,i,n){this.path=i,this.parsedPath=n||Zi.parseTrackName(i),this.node=Zi.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,n){return t&&t.isAnimationObjectGroup?new Zi.Composite(t,i,n):new Zi(t,i,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(md,"")}static parseTrackName(t){const i=Md.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Sd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(i);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===i||o.uuid===i)return o;const l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[i++]=n[s]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[i++]}_setValue_array_setNeedsUpdate(t,i){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node;const i=this.parsedPath,n=i.objectName,s=i.propertyName;let r=i.propertyIndex;if(t||(t=Zi.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=i.objectIndex;switch(n){case"materials":if(!t.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[s];if(a===void 0){Pe("PropertyBinding: Trying to update property for track: "+i.nodeName+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=bd;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $u=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}},Ed=class extends to{constructor(e=10,t=10,i=4473924,n=8947848){i=new Ve(i),n=new Ve(n);const s=t/2,r=e/t,a=e/2,o=[],l=[];for(let h=0,u=0,m=-a;h<=t;h++,m+=r){o.push(-a,0,m,a,0,m),o.push(m,0,-a,m,0,a);const v=h===s?i:n;v.toArray(l,u),u+=3,v.toArray(l,u),u+=3,v.toArray(l,u),u+=3,v.toArray(l,u),u+=3}const c=new _t;c.setAttribute("position",new qe(o,3)),c.setAttribute("color",new qe(l,3));const d=new ji({vertexColors:!0,toneMapped:!1});super(c,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function ha(e,t,i,n){const s=Td(n);switch(i){case cl:return e*t;case hl:return e*t/s.components*s.byteLength;case Fa:return e*t/s.components*s.byteLength;case cs:return e*t*2/s.components*s.byteLength;case Ba:return e*t*2/s.components*s.byteLength;case dl:return e*t*3/s.components*s.byteLength;case os:return e*t*4/s.components*s.byteLength;case Ga:return e*t*4/s.components*s.byteLength;case ul:case fl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pl:case ml:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vl:case yl:return Math.max(e,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(e,8)*Math.max(t,8)/2;case xl:case Ml:case bl:case El:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sl:case Tl:case wl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Hl:case zl:case Vl:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Wl:case Xl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Kl:case ql:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Td(e){switch(e){case vi:case sl:return{byteLength:1,components:1};case Ua:case rl:case _i:return{byteLength:2,components:1};case Oa:case ka:return{byteLength:2,components:4};case Pi:case al:case vs:return{byteLength:4,components:1};case ol:case ll:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wo(){let e=null,t=!1,i=null,n=null;function s(r,a){n=e.requestAnimationFrame(s),i(r,a)}return{start:function(){t!==!0&&i!==null&&e!==null&&(n=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){i=r},setContext:function(r){e=r}}}function wd(e){const t=new WeakMap;function i(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,d),o.onUploadCallback();let m;if(c instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=e.SHORT;else if(c instanceof Uint32Array)m=e.UNSIGNED_INT;else if(c instanceof Int32Array)m=e.INT;else if(c instanceof Int8Array)m=e.BYTE;else if(c instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(e.bindBuffer(c,o),h.length===0)e.bufferSubData(c,0,d);else{h.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<h.length;m++){const v=h[u],M=h[m];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++u,h[u]=M)}h.length=u+1;for(let m=0,v=h.length;m<v;m++){const M=h[m];e.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ne={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},pe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Jt={basic:{uniforms:At([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:At([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:At([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:At([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:At([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:At([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:At([pe.points,pe.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:At([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:At([pe.common,pe.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:At([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:At([pe.sprite,pe.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:At([pe.common,pe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:At([pe.lights,pe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Jt.physical={uniforms:At([Jt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var Qn={r:0,b:0,g:0},Ad=new nt,Ao=new De;Ao.set(-1,0,0,0,1,0,0,0,1);function Rd(e,t,i,n,s,r){const a=new Ve(0);let o=s===!0?0:1,l,c,d=null,h=0,u=null;function m(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){const _=y.backgroundBlurriness>0;E=t.get(E,_)}return E}function v(y){let E=!1;const _=m(y);_===null?p(a,o):_&&_.isColor&&(p(_,1),E=!0);const w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(y,E){const _=m(E);_&&_.isCubeTexture?(c===void 0&&(c=new Fe(new Ri(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:tn(Jt.backgroundCube.uniforms),vertexShader:Jt.backgroundCube.vertexShader,fragmentShader:Jt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ad.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ao),c.material.toneMapped=He.getTransfer(_.colorSpace)!==us,(d!==_||h!==_.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,d=_,h=_.version,u=e.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Fe(new po(2,2),new Li({name:"BackgroundMaterial",uniforms:tn(Jt.background.uniforms),vertexShader:Jt.background.vertexShader,fragmentShader:Jt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=He.getTransfer(_.colorSpace)!==us,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,d=_,h=_.version,u=e.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,E){y.getRGB(Qn,xo(e)),i.buffers.color.setClear(Qn.r,Qn.g,Qn.b,E,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:v,addToRenderList:M,dispose:f}}function Cd(e,t){const i=e.getParameter(e.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(I,k,K,D,z){let Z=!1;const B=h(I,D,K,k);r!==B&&(r=B,c(r.object)),Z=m(I,D,K,z),Z&&v(I,D,K,z),z!==null&&t.update(z,e.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(I,k,K,D),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function d(I){return e.deleteVertexArray(I)}function h(I,k,K,D){const z=D.wireframe===!0;let Z=n[k.id];Z===void 0&&(Z={},n[k.id]=Z);const B=I.isInstancedMesh===!0?I.id:0;let le=Z[B];le===void 0&&(le={},Z[B]=le);let X=le[K.id];X===void 0&&(X={},le[K.id]=X);let q=X[z];return q===void 0&&(q=u(l()),X[z]=q),q}function u(I){const k=[],K=[],D=[];for(let z=0;z<i;z++)k[z]=0,K[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:K,attributeDivisors:D,object:I,attributes:{},index:null}}function m(I,k,K,D){const z=r.attributes,Z=k.attributes;let B=0;const le=K.getAttributes();for(const X in le)if(le[X].location>=0){const q=z[X];let ne=Z[X];if(ne===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor)),q===void 0||q.attribute!==ne||ne&&q.data!==ne.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function v(I,k,K,D){const z={},Z=k.attributes;let B=0;const le=K.getAttributes();for(const X in le)if(le[X].location>=0){let q=Z[X];q===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(q=I.instanceColor));const ne={};ne.attribute=q,q&&q.data&&(ne.data=q.data),z[X]=ne,B++}r.attributes=z,r.attributesNum=B,r.index=D}function M(){const I=r.newAttributes;for(let k=0,K=I.length;k<K;k++)I[k]=0}function p(I){f(I,0)}function f(I,k){const K=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;K[I]=1,D[I]===0&&(e.enableVertexAttribArray(I),D[I]=1),z[I]!==k&&(e.vertexAttribDivisor(I,k),z[I]=k)}function y(){const I=r.newAttributes,k=r.enabledAttributes;for(let K=0,D=k.length;K<D;K++)k[K]!==I[K]&&(e.disableVertexAttribArray(K),k[K]=0)}function E(I,k,K,D,z,Z,B){B===!0?e.vertexAttribIPointer(I,k,K,z,Z):e.vertexAttribPointer(I,k,K,D,z,Z)}function _(I,k,K,D){M();const z=D.attributes,Z=K.getAttributes(),B=k.defaultAttributeValues;for(const le in Z){const X=Z[le];if(X.location>=0){let q=z[le];if(q===void 0&&(le==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),le==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){const ne=q.normalized,Ce=q.itemSize,Y=t.get(q);if(Y===void 0)continue;const te=Y.buffer,_e=Y.type,be=Y.bytesPerElement,Te=_e===e.INT||_e===e.UNSIGNED_INT||q.gpuType===1013;if(q.isInterleavedBufferAttribute){const de=q.data,Ue=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Xe=q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let we=0;we<X.locationSize;we++)f(X.location+we,de.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let we=0;we<X.locationSize;we++)p(X.location+we);e.bindBuffer(e.ARRAY_BUFFER,te);for(let we=0;we<X.locationSize;we++)E(X.location+we,Ce/X.locationSize,_e,ne,Ue*be,(Xe+Ce/X.locationSize*we)*be,Te)}else{if(q.isInstancedBufferAttribute){for(let de=0;de<X.locationSize;de++)f(X.location+de,q.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let de=0;de<X.locationSize;de++)p(X.location+de);e.bindBuffer(e.ARRAY_BUFFER,te);for(let de=0;de<X.locationSize;de++)E(X.location+de,Ce/X.locationSize,_e,ne,Ce*be,Ce/X.locationSize*de*be,Te)}}else if(B!==void 0){const ne=B[le];if(ne!==void 0)switch(ne.length){case 2:e.vertexAttrib2fv(X.location,ne);break;case 3:e.vertexAttrib3fv(X.location,ne);break;case 4:e.vertexAttrib4fv(X.location,ne);break;default:e.vertexAttrib1fv(X.location,ne)}}}}y()}function w(){R();for(const I in n){const k=n[I];for(const K in k){const D=k[K];for(const z in D){const Z=D[z];for(const B in Z)d(Z[B].object),delete Z[B];delete D[z]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;const k=n[I.id];for(const K in k){const D=k[K];for(const z in D){const Z=D[z];for(const B in Z)d(Z[B].object),delete Z[B];delete D[z]}}delete n[I.id]}function g(I){for(const k in n){const K=n[k];for(const D in K){const z=K[D];if(z[I.id]===void 0)continue;const Z=z[I.id];for(const B in Z)d(Z[B].object),delete Z[B];delete z[I.id]}}}function b(I){for(const k in n){const K=n[k],D=I.isInstancedMesh===!0?I.id:0,z=K[D];if(z!==void 0){for(const Z in z){const B=z[Z];for(const le in B)d(B[le].object),delete B[le];delete z[Z]}delete K[D],Object.keys(K).length===0&&delete n[k]}}}function R(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:O,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:p,disableUnusedAttributes:y}}function Pd(e,t,i){let n;function s(l){n=l}function r(l,c){e.drawArrays(n,l,c),i.update(c,n,1)}function a(l,c,d){d!==0&&(e.drawArraysInstanced(n,l,c,d),i.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let u=0;u<d;u++)h+=c[u];i.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Id(e,t,i,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==1023&&n.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const b=g===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==1009&&g!==1015&&!b&&n.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp";const d=l(c);d!==c&&(Ee("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&h===!1;i.reversedDepthBuffer===!0&&h===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&h===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:_,maxSamples:w,samples:A}}function Ld(e){const t=this;let i=null,n=0,s=!1,r=!1;const a=new gi,o=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const m=h.length!==0||u||n!==0||s;return s=u,n=h.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){i=d(h,u,0)},this.setState=function(h,u,m){const v=h.clippingPlanes,M=h.clipIntersection,p=h.clipShadows,f=e.get(h);if(!s||v===null||v.length===0||r&&!p)r?d(null):c();else{const y=r?0:n,E=y*4;let _=f.clippingState||null;l.value=_,_=d(v,u,E,m);for(let w=0;w!==E;++w)_[w]=i[w];f.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,m,v){const M=h!==null?h.length:0;let p=null;if(M!==0){if(p=l.value,v!==!0||p===null){const f=m+M*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let E=0,_=m;E!==M;++E,_+=4)a.copy(h[E]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var hr=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new io(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ri(5,5,5),s=new Li({name:"CubemapFromEquirect",uniforms:tn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const r=new Fe(n,s),a=t.minFilter;return t.minFilter===1008&&(t.minFilter=Yt),new sr(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,n);e.setRenderTarget(s)}},ua=256,Dd=3,Nd=20,Ro=256,Co=16,Ud=3,Od=new L,kd=new Ve,fa=class Po{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sr(1,10,null),this._boxMesh=new Fe(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,n=.1,s=100,r={}){const{size:a=256,position:o=Od}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);i>0&&(d.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(kd));const p=new sr(n,s,d);return p.position.copy(o),p.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=v,t.background=M,i>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,i)),this._applyPMREM(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ga(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ma(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(ua,za(t))}_fromTexture(t,i){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?ua:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,i=pa(t,!1,!1),n=Math.log2(t)-Dd;for(let s=0;s<=n;s++)i.texture.mipmaps.push({width:t>>s,height:t>>s});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==i||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pa(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=i;const a=t.width>>i;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ga()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ma()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fd(),this._integrationMaterial=Bd());const i=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(i/Co);for(let a=0;a<=n;a++){const o=Po.lodToRoughness(a,n);if(a>n-Ud)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(i)+.5*Math.log2(6/(Ro*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Gd());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function pa(e,t,i){return new hr(e,{minFilter:gs,generateMipmaps:t,type:_i,colorSpace:nr,depthBuffer:i})}function Rn(e,t,i){return new Li({name:e,uniforms:t,vertexShader:Ne.cube_vert,fragmentShader:i,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Fd(){return Rn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ro}u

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
	`)}function Bd(){return Rn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Co}},`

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
	`)}function Gd(){return Rn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nd}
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
	`)}function ma(){return Rn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ga(){return Rn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hd(e){let t=new WeakMap,i=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){const m=u.mapping;if(m===303||m===304){if(t.has(u))return o(t.get(u).texture,u.mapping);{const v=u.image;if(v&&v.height>0){const M=new hr(v.height);return M.fromEquirectangularTexture(e,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const m=u.mapping,v=m===303||m===304,M=m===301||m===302;if(v||M){let p=i.get(u);const f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new fa(e)),p=v?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,i.set(u,p),p.texture;if(p!==void 0)return p.texture;{const y=u.image;return v&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new fa(e)),p=v?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,i.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function o(u,m){return m===303?u.mapping=301:m===304&&(u.mapping=302),u}function l(u){let m=0;const v=6;for(let M=0;M<v;M++)u[M]!==void 0&&m++;return m===v}function c(u){const m=u.target;m.removeEventListener("dispose",c);const v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function d(u){const m=u.target;m.removeEventListener("dispose",d);const v=i.get(m);v!==void 0&&(i.delete(m),v.dispose())}function h(){t=new WeakMap,i=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function zd(e){const t={};function i(n){if(t[n]!==void 0)return t[n];const s=e.getExtension(n);return t[n]=s,s}return{has:function(n){return i(n)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(n){const s=i(n);return s===null&&ts("WebGLRenderer: "+n+" extension not supported."),s}}}function Vd(e,t,i,n){const s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(const p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);const M=r.get(v);M&&(t.remove(M),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function c(v,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),i.memory.geometries++),M}function d(v){const M=v.attributes;for(const p in M)t.update(M[p],e.ARRAY_BUFFER)}function h(v){const M=v.index,p=v.attributes.position;let f=0;if(p===void 0)return;const y=M!==null?M.array.length:p.array.length/3-1,E=new(p.count>=65535?ja:Za)(Math.ceil(y/3)*6,1),_=E.array;if(M!==null){const A=M.array;f=M.version;for(let g=0,b=0;g<y;g+=3){const R=A[g+0],O=A[g+1],I=A[g+2];_[b++]=R,_[b++]=O,_[b++]=O,_[b++]=I,_[b++]=I,_[b++]=R}}else{f=p.version;for(let A=0,g=0;A<y;A+=3){const b=A+0,R=A+1,O=A+2;_[g++]=b,_[g++]=R,_[g++]=R,_[g++]=O,_[g++]=O,_[g++]=b}}E.version=f;const w=r.get(v);w&&t.remove(w),r.set(v,E)}function u(v){const M=r.get(v);if(M){const p=v.index;p!==null&&M.version<p.version&&h(v)}else h(v);return r.get(v)}function m(){for(const v in s){const M=s[v].deref();M!==void 0&&l(M)}}return{get:c,update:d,getWireframeAttribute:u,dispose:m}}function Wd(e,t,i){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){e.drawElements(n,u,r,h*a),i.update(u,n,1)}function c(h,u,m){m!==0&&(e.drawElementsInstanced(n,u,r,h*a,m),i.update(u,n,m))}function d(h,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,m);let v=0;for(let M=0;M<m;M++)v+=u[M];i.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Xd(e){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(i.calls++,a){case e.TRIANGLES:i.triangles+=o*(r/3);break;case e.LINES:i.lines+=o*(r/2);break;case e.LINE_STRIP:i.lines+=o*(r-1);break;case e.LINE_LOOP:i.lines+=o*r;break;case e.POINTS:i.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a)}}function s(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:s,update:n}}function Kd(e,t,i){const n=new WeakMap,s=new at;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let O=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",O)};var m=O;u!==void 0&&u.texture.dispose();const v=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let _=0;v===!0&&(_=1),M===!0&&(_=2),p===!0&&(_=3);let w=o.attributes.position.count*_,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const g=new Float32Array(w*A*4*h),b=new Xa(g,w,A,h);b.type=vs,b.needsUpdate=!0;const R=_*4;for(let I=0;I<h;I++){const k=f[I],K=y[I],D=E[I],z=w*A*4*I;for(let Z=0;Z<k.count;Z++){const B=Z*R;v===!0&&(s.fromBufferAttribute(k,Z),g[z+B+0]=s.x,g[z+B+1]=s.y,g[z+B+2]=s.z,g[z+B+3]=0),M===!0&&(s.fromBufferAttribute(K,Z),g[z+B+4]=s.x,g[z+B+5]=s.y,g[z+B+6]=s.z,g[z+B+7]=0),p===!0&&(s.fromBufferAttribute(D,Z),g[z+B+8]=s.x,g[z+B+9]=s.y,g[z+B+10]=s.z,g[z+B+11]=D.itemSize===4?s.w:1)}}u={count:h,texture:b,size:new Oe(w,A)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,i);else{let v=0;for(let p=0;p<c.length;p++)v+=c[p];const M=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(e,"morphTargetBaseInfluence",M),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function qd(e,t,i,n,s){let r=new WeakMap;function a(c){const d=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(i.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return u}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),i.remove(d.instanceMatrix),d.instanceColor!==null&&i.remove(d.instanceColor)}return{update:a,dispose:o}}var Yd={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function $d(e,t,i,n,s,r){const a=new Qt(t,i,{type:e,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new _t;d.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new qe([0,2,0,0,2,0],2));const h=new qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Fe(d,h),m=new To(-1,1,1,-1,0,1);let v=null,M=null,p=!1,f,y=null,E=[],_=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),l!==null&&l.setSize(w,A);for(let g=0;g<E.length;g++){const b=E[g];b.setSize&&b.setSize(w,A)}},this.setEffects=function(w){E=w,_=E.length>0&&E[0].isRenderPass===!0;const A=a.width,g=a.height;E.length>0&&o===null&&(o=new Qt(A,g,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new Qt(A,g,{type:_i,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&E.some(R=>R.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new en(A,g),r===!0&&(c.format=ls,c.type=ar)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let R=0;R<E.length;R++){const O=E[R];O.setSize&&O.setSize(A,g),b&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(w,A){if(p||w.toneMapping===0&&E.length===0)return!1;if(y=A,A!==null){const g=A.width,b=A.height;(a.width!==g||a.height!==b)&&this.setSize(g,b)}return _===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=0,!0},this.hasRenderPass=function(){return _},this.end=function(w,A){w.toneMapping=f,p=!0;let g=a,b=o;for(let R=0;R<E.length;R++){const O=E[R];O.enabled!==!1&&(O.render(w,b,g,A),O.needsSwap!==!1&&(g=b,b=b===o?l:o))}if(v!==w.outputColorSpace||M!==w.toneMapping){v=w.outputColorSpace,M=w.toneMapping,h.defines={},He.getTransfer(v)==="srgb"&&(h.defines.SRGB_TRANSFER="");const R=Yd[M];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(y),w.render(u,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}var Io=new $t,Lo=new en(1,1),Do=new no(1),No=new Xa,Uo=new Sc,Oo=new io,va=[],_a=[],ya=new Float32Array(16),xa=new Float32Array(9),Ma=new Float32Array(4);function sn(e,t,i){const n=e[0];if(n<=0||n>0)return e;const s=t*i;let r=va[s];if(r===void 0&&(r=new Float32Array(s),va[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=i,e[a].toArray(r,o)}return r}function dt(e,t){if(e.length!==t.length)return!1;for(let i=0,n=e.length;i<n;i++)if(e[i]!==t[i])return!1;return!0}function ht(e,t){for(let i=0,n=t.length;i<n;i++)e[i]=t[i]}function xs(e,t){let i=_a[t];i===void 0&&(i=new Int32Array(t),_a[t]=i);for(let n=0;n!==t;++n)i[n]=e.allocateTextureUnit();return i}function Zd(e,t){const i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function jd(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(dt(i,t))return;e.uniform2fv(this.addr,t),ht(i,t)}}function Jd(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(dt(i,t))return;e.uniform3fv(this.addr,t),ht(i,t)}}function Qd(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(dt(i,t))return;e.uniform4fv(this.addr,t),ht(i,t)}}function eh(e,t){const i=this.cache,n=t.elements;if(n===void 0){if(dt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),ht(i,t)}else{if(dt(i,n))return;Ma.set(n),e.uniformMatrix2fv(this.addr,!1,Ma),ht(i,n)}}function th(e,t){const i=this.cache,n=t.elements;if(n===void 0){if(dt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),ht(i,t)}else{if(dt(i,n))return;xa.set(n),e.uniformMatrix3fv(this.addr,!1,xa),ht(i,n)}}function ih(e,t){const i=this.cache,n=t.elements;if(n===void 0){if(dt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),ht(i,t)}else{if(dt(i,n))return;ya.set(n),e.uniformMatrix4fv(this.addr,!1,ya),ht(i,n)}}function nh(e,t){const i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function sh(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(dt(i,t))return;e.uniform2iv(this.addr,t),ht(i,t)}}function rh(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(dt(i,t))return;e.uniform3iv(this.addr,t),ht(i,t)}}function ah(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(dt(i,t))return;e.uniform4iv(this.addr,t),ht(i,t)}}function oh(e,t){const i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function lh(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(dt(i,t))return;e.uniform2uiv(this.addr,t),ht(i,t)}}function ch(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(dt(i,t))return;e.uniform3uiv(this.addr,t),ht(i,t)}}function dh(e,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(dt(i,t))return;e.uniform4uiv(this.addr,t),ht(i,t)}}function Ms(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hh(e,t,i){const n=this.cache,s=i.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=Ms(Lo):r=Io,i.setTexture2D(t||r,s)}function uh(e,t,i){const n=this.cache,s=i.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s),i.setTexture3D(t||Uo,s)}function fh(e,t,i){const n=this.cache,s=i.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Ms(Do):r=Oo,i.setTextureCube(t||r,s)}function ph(e,t,i){const n=this.cache,s=i.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s),i.setTexture2DArray(t||No,s)}function mh(e){switch(e){case 5126:return Zd;case 35664:return jd;case 35665:return Jd;case 35666:return Qd;case 35674:return eh;case 35675:return th;case 35676:return ih;case 5124:case 35670:return nh;case 35667:case 35671:return sh;case 35668:case 35672:return rh;case 35669:case 35673:return ah;case 5125:return oh;case 36294:return lh;case 36295:return ch;case 36296:return dh;case 35678:case 36198:case 36298:case 36306:case 35682:return hh;case 35679:case 36299:case 36307:return uh;case 35680:case 36300:case 36308:case 36293:return fh;case 36289:case 36303:case 36311:case 36292:return ph}}function gh(e,t){e.uniform1fv(this.addr,t)}function vh(e,t){const i=sn(t,this.size,2);e.uniform2fv(this.addr,i)}function _h(e,t){const i=sn(t,this.size,3);e.uniform3fv(this.addr,i)}function yh(e,t){const i=sn(t,this.size,4);e.uniform4fv(this.addr,i)}function xh(e,t){const i=sn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Mh(e,t){const i=sn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Sh(e,t){const i=sn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function bh(e,t){e.uniform1iv(this.addr,t)}function Eh(e,t){e.uniform2iv(this.addr,t)}function Th(e,t){e.uniform3iv(this.addr,t)}function wh(e,t){e.uniform4iv(this.addr,t)}function Ah(e,t){e.uniform1uiv(this.addr,t)}function Rh(e,t){e.uniform2uiv(this.addr,t)}function Ch(e,t){e.uniform3uiv(this.addr,t)}function Ph(e,t){e.uniform4uiv(this.addr,t)}function Ih(e,t,i){const n=this.cache,s=t.length,r=xs(i,s);dt(n,r)||(e.uniform1iv(this.addr,r),ht(n,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=Ms(Lo):a=Io;for(let o=0;o!==s;++o)i.setTexture2D(t[o]||a,r[o])}function Lh(e,t,i){const n=this.cache,s=t.length,r=xs(i,s);dt(n,r)||(e.uniform1iv(this.addr,r),ht(n,r));for(let a=0;a!==s;++a)i.setTexture3D(t[a]||Uo,r[a])}function Dh(e,t,i){const n=this.cache,s=t.length,r=xs(i,s);dt(n,r)||(e.uniform1iv(this.addr,r),ht(n,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Ms(Do):a=Oo;for(let o=0;o!==s;++o)i.setTextureCube(t[o]||a,r[o])}function Nh(e,t,i){const n=this.cache,s=t.length,r=xs(i,s);dt(n,r)||(e.uniform1iv(this.addr,r),ht(n,r));for(let a=0;a!==s;++a)i.setTexture2DArray(t[a]||No,r[a])}function Uh(e){switch(e){case 5126:return gh;case 35664:return vh;case 35665:return _h;case 35666:return yh;case 35674:return xh;case 35675:return Mh;case 35676:return Sh;case 5124:case 35670:return bh;case 35667:case 35671:return Eh;case 35668:case 35672:return Th;case 35669:case 35673:return wh;case 5125:return Ah;case 36294:return Rh;case 36295:return Ch;case 36296:return Ph;case 35678:case 36198:case 36298:case 36306:case 35682:return Ih;case 35679:case 36299:case 36307:return Lh;case 35680:case 36300:case 36308:case 36293:return Dh;case 36289:case 36303:case 36311:case 36292:return Nh}}var Oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mh(t.type)}},kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uh(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const a=n[s];a.setValue(e,t[a.id],i)}}},js=/(\w+)(\])?(\[|\.)?/g;function Sa(e,t){e.seq.push(t),e.map[t.id]=t}function Bh(e,t,i){const n=e.name,s=n.length;for(js.lastIndex=0;;){const r=js.exec(n),a=js.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sa(i,c===void 0?new Oh(o,e,t):new kh(o,e,t));break}else{let d=i.map[o];d===void 0&&(d=new Fh(o),Sa(i,d)),i=d}}}var rs=class{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r);Bh(a,e.getUniformLocation(t,a.name),this)}const n=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(r):s.push(r);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,r=t.length;s!==r;++s){const a=t[s],o=i[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const r=e[n];r.id in t&&i.push(r)}return i}};function ba(e,t,i){const n=e.createShader(t);return e.shaderSource(n,i),e.compileShader(n),n}var Gh=37297,Hh=0;function zh(e,t){const i=e.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,i.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${i[a]}`)}return n.join(`
`)}var Ea=new De;function Vh(e){He._getMatrix(Ea,He.workingColorSpace,e);const t=`mat3( ${Ea.elements.map(i=>i.toFixed(4))} )`;switch(He.getTransfer(e)){case hs:return[t,"LinearTransferOETF"];case us:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ta(e,t,i){const n=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return i.toUpperCase()+`

`+s+`

`+zh(e.getShaderSource(t),a)}else return s}function Wh(e,t){const i=Vh(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xh={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Kh(e,t){const i=Xh[t];return i===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var es=new L;function qh(){return He.getLuminanceCoefficients(es),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${es.x.toFixed(4)}, ${es.y.toFixed(4)}, ${es.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yh(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mn).join(`
`)}function $h(e){const t=[];for(const i in e){const n=e[i];n!==!1&&t.push("#define "+i+" "+n)}return t.join(`
`)}function Zh(e,t){const i={},n=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=e.getActiveAttrib(t,s),a=r.name;let o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),i[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return i}function mn(e){return e!==""}function wa(e,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Aa(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jh=/^[ \t]*#include +<([\w\d./]+)>/gm;function rr(e){return e.replace(jh,Jh)}function Jh(e,t){const i=Ne[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rr(i)}var Qh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ra(e){return e.replace(Qh,eu)}function eu(e,t,i,n){let s="";for(let r=parseInt(t);r<parseInt(i);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ca(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var tu={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function iu(e){return tu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nu={302:"ENVMAP_MODE_REFRACTION"};function su(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":nu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ru={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function au(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":ru[e.combine]||"ENVMAP_BLENDING_NONE"}function ou(e,t,i,n){const s=e.getContext(),r=i.defines;let a=i.vertexShader,o=i.fragmentShader;const l=iu(i),c=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=su(i),h=au(i),u=Yh(i),m=$h(r),v=s.createProgram();let M,p,f=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(mn).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(mn).join(`
`),p.length>0&&(p+=`
`)):(M=[Ca(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+d:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mn).join(`
`),p=[Ca(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMap?"#define "+h:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==0?"#define TONE_MAPPING":"",i.toneMapping!==0?Ne.tonemapping_pars_fragment:"",i.toneMapping!==0?Kh("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Wh("linearToOutputTexel",i.outputColorSpace),qh(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(mn).join(`
`)),a=rr(a),a=wa(a,i),a=Aa(a,i),o=rr(o),o=wa(o,i),o=Aa(o,i),a=Ra(a),o=Ra(o),i.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",i.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=f+M+a,E=f+p+o,_=ba(s,s.VERTEX_SHADER,y),w=ba(s,s.FRAGMENT_SHADER,E);s.attachShader(v,_),s.attachShader(v,w),i.index0AttributeName!==void 0?s.bindAttribLocation(v,0,i.index0AttributeName):i.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(O){if(e.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(_)||"",K=s.getShaderInfoLog(w)||"",D=I.trim(),z=k.trim(),Z=K.trim();let B=!0,le=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,_,w);else{const X=Ta(s,_,"vertex"),q=Ta(s,w,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+D+`
`+X+`
`+q)}else D!==""?Ee("WebGLProgram: Program Info Log:",D):(z===""||Z==="")&&(le=!1);le&&(O.diagnostics={runnable:B,programLog:D,vertexShader:{log:z,prefix:M},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(_),s.deleteShader(w),g=new rs(s,v),b=Zh(s,v)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,Gh)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Hh++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=w,this}var lu=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new du(e),t.set(e,i)),i}},du=class{constructor(e){this.id=lu++,this.code=e,this.usedTimes=0}};function hu(e){return e===1030||e===37490||e===36285}function uu(e,t,i,n,s,r){const a=new Ya,o=new cu,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,b,R,O,I,k){const K=O.fog,D=I.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?O.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||z,Z),le=u[g.type];let X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&Ee("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));const q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=q!==void 0?q.length:0;let Ce=0;D.morphAttributes.position!==void 0&&(Ce=1),D.morphAttributes.normal!==void 0&&(Ce=2),D.morphAttributes.color!==void 0&&(Ce=3);let Y,te,_e,be;if(le){const me=Jt[le];Y=me.vertexShader,te=me.fragmentShader}else{Y=g.vertexShader,te=g.fragmentShader;const me=o.getVertexShaderStage(g),et=o.getFragmentShaderStage(g);o.update(g,me,et),_e=me.id,be=et.id}const Te=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),Ue=I.isInstancedMesh===!0,Xe=I.isBatchedMesh===!0,we=!!g.map,pt=!!g.matcap,Tt=!!B,mt=Tt&&B.isPMREMTexture===!0,ot=!!g.aoMap,Ct=!!g.lightMap,Lt=!!g.bumpMap&&g.wireframe===!1,lt=!!g.normalMap,yt=!!g.displacementMap,Pt=!!g.emissiveMap,It=!!g.metalnessMap,Bt=!!g.roughnessMap,U=g.anisotropy>0,Gt=g.clearcoat>0,Ze=g.diffuseRoughness>0,ut=g.dispersion>0,fe=g.retroreflectivity>0,je=g.iridescence>0,Ae=g.sheen>0,Le=g.transmission>0,xt=U&&!!g.anisotropyMap,T=Gt&&!!g.clearcoatMap,x=Gt&&!!g.clearcoatNormalMap,G=Gt&&!!g.clearcoatRoughnessMap,Q=Ze&&!!g.diffuseRoughnessMap,$=je&&!!g.iridescenceMap,re=je&&!!g.iridescenceThicknessMap,ae=Ae&&!!g.sheenColorMap,N=Ae&&!!g.sheenRoughnessMap,J=!!g.specularMap,ve=!!g.specularColorMap,C=!!g.specularIntensityMap,W=Le&&!!g.transmissionMap,j=Le&&!!g.thicknessMap,ie=!!g.gradientMap,he=!!g.alphaMap,oe=g.alphaTest>0,Me=!!g.alphaHash,ee=!!g.extensions;let Ie=0;g.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Ie=e.toneMapping);const Re=mt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ge={shaderID:le,shaderType:g.type,shaderName:g.name,vertexShader:Y,fragmentShader:te,defines:g.defines,customVertexShaderID:_e,customFragmentShaderID:be,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Xe,batchingColor:Xe&&I._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&I.instanceColor!==null,instancingMorph:Ue&&I.morphTexture!==null,outputColorSpace:Te===null?e.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:we,matcap:pt,envMap:Tt,envMapMode:Tt&&B.mapping,envMapPMREM:mt,envMapMaxLod:mt?Re.length-1:null,envMapSize:mt?Re[0].width:null,aoMap:ot,lightMap:Ct,bumpMap:Lt,normalMap:lt,displacementMap:yt,emissiveMap:Pt,normalMapObjectSpace:lt&&g.normalMapType===1,normalMapTangentSpace:lt&&g.normalMapType===0,packedNormalMap:lt&&g.normalMapType===0&&hu(g.normalMap.format),metalnessMap:It,roughnessMap:Bt,anisotropy:U,anisotropyMap:xt,clearcoat:Gt,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:Ze,diffuseRoughnessMap:Q,dispersion:ut,retroreflection:fe,iridescence:je,iridescenceMap:$,iridescenceThicknessMap:re,sheen:Ae,sheenColorMap:ae,sheenRoughnessMap:N,specularMap:J,specularColorMap:ve,specularIntensityMap:C,transmission:Le,transmissionMap:W,thicknessMap:j,gradientMap:ie,opaque:g.transparent===!1&&g.blending===1&&g.alphaToCoverage===!1,alphaMap:he,alphaTest:oe,alphaHash:Me,combine:g.combine,mapUv:we&&m(g.map.channel),aoMapUv:ot&&m(g.aoMap.channel),lightMapUv:Ct&&m(g.lightMap.channel),bumpMapUv:Lt&&m(g.bumpMap.channel),normalMapUv:lt&&m(g.normalMap.channel),displacementMapUv:yt&&m(g.displacementMap.channel),emissiveMapUv:Pt&&m(g.emissiveMap.channel),metalnessMapUv:It&&m(g.metalnessMap.channel),roughnessMapUv:Bt&&m(g.roughnessMap.channel),anisotropyMapUv:xt&&m(g.anisotropyMap.channel),clearcoatMapUv:T&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:$&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:re&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:N&&m(g.sheenRoughnessMap.channel),specularMapUv:J&&m(g.specularMap.channel),specularColorMapUv:ve&&m(g.specularColorMap.channel),specularIntensityMapUv:C&&m(g.specularIntensityMap.channel),transmissionMapUv:W&&m(g.transmissionMap.channel),thicknessMapUv:j&&m(g.thicknessMap.channel),alphaMapUv:he&&m(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(lt||U),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(we||he),fog:!!K,useFog:g.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&lt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:we&&g.map.isVideoTexture===!0&&He.getTransfer(g.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Pt&&g.emissiveMap.isVideoTexture===!0&&He.getTransfer(g.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===2,flipSided:g.side===1,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ee&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&g.extensions.multiDraw===!0||Xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function M(g){const b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(const R in g.defines)b.push(R),b.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(p(b,g),f(b,g),b.push(e.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function f(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){const b=u[g.type];let R;if(b){const O=Jt[b];R=Wc.clone(O.uniforms)}else R=g.uniforms;return R}function E(g,b){let R=d.get(b);return R!==void 0?++R.usedTimes:(R=new ou(e,b,g,s),c.push(R),d.set(b,R)),R}function _(g){if(--g.usedTimes===0){const b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:y,acquireProgram:E,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:A}}function fu(){let e=new WeakMap;function t(a){return e.has(a)}function i(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function n(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:i,remove:n,update:s,dispose:r}}function pu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Pa(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ia(){const e=[];let t=0;const i=[],n=[],s=[];function r(){t=0,i.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,v,M,p,f){let y=e[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:v,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:f},e[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=v,y.materialVariant=a(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=p,y.group=f),t++,y}function l(u,m,v,M,p,f,y){y.reversedDepth===!0&&(p=-p);const E=o(u,m,v,M,p,f);v.transmission>0?n.push(E):v.transparent===!0?s.push(E):i.push(E)}function c(u,m,v,M,p,f){const y=o(u,m,v,M,p,f);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):i.unshift(y)}function d(u,m){i.length>1&&i.sort(u||pu),n.length>1&&n.sort(m||Pa),s.length>1&&s.sort(m||Pa)}function h(){for(let u=t,m=e.length;u<m;u++){const v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:i,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function mu(){let e=new WeakMap;function t(n,s){const r=e.get(n);let a;return r===void 0?(a=new Ia,e.set(n,[a])):s>=r.length?(a=new Ia,r.push(a)):a=r[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function gu(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new L,color:new Ve};break;case"SpotLight":i={position:new L,direction:new L,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new L,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":i={direction:new L,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":i={color:new Ve,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=i,i}}}function vu(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=i,i}}}var _u=0;function yu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function xu(e){const t=new gu,i=vu(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new nt,a=new nt;function o(c){let d=0,h=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let m=0,v=0,M=0,p=0,f=0,y=0,E=0,_=0,w=0,A=0,g=0,b=0,R=0,O=0;c.sort(yu);for(let k=0,K=c.length;k<K;k++){const D=c[k],z=D.color,Z=D.intensity,B=D.distance;let le=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===1030?le=D.shadow.map.texture:le=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=z.r*Z,h+=z.g*Z,u+=z.b*Z;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],Z);O++}else if(D.isSunLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,ne=i.get(D);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[v]=ne,n.sunShadowMap[v]=le;const Ce=q.getViewportCount();for(let Y=0;Y<Ce;Y++)n.sunShadowMatrix[M+Y]=q.getMatrix(Y),n.sunShadowCascade[M+Y]=q._cascadeData[Y];M+=Ce,v++}n.sun[m]=X,m++}else if(D.isDirectionalLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,ne=i.get(D);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,n.directionalShadow[p]=ne,n.directionalShadowMap[p]=le,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=X,p++}else if(D.isSpotLight){const X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(z).multiplyScalar(Z),X.distance=B,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[y]=X;const q=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,q.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=q.matrix,D.castShadow){const ne=i.get(D);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,n.spotShadow[y]=ne,n.spotShadowMap[y]=le,g++}y++}else if(D.isRectAreaLight){const X=t.get(D);X.color.copy(z).multiplyScalar(Z),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=X,E++}else if(D.isPointLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const q=D.shadow,ne=i.get(D);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,ne.shadowCameraNear=q.camera.near,ne.shadowCameraFar=q.camera.far,n.pointShadow[f]=ne,n.pointShadowMap[f]=le,n.pointShadowMatrix[f]=D.shadow.matrix,A++}n.point[f]=X,f++}else if(D.isHemisphereLight){const X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(Z),X.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[_]=X,_++}}E>0&&(e.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const I=n.hash;(I.sunLength!==m||I.directionalLength!==p||I.pointLength!==f||I.spotLength!==y||I.rectAreaLength!==E||I.hemiLength!==_||I.numSunShadows!==v||I.numDirectionalShadows!==w||I.numPointShadows!==A||I.numSpotShadows!==g||I.numSpotMaps!==b||I.numLightProbes!==O)&&(n.sun.length=m,n.directional.length=p,n.spot.length=y,n.rectArea.length=E,n.point.length=f,n.hemi.length=_,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=O,I.sunLength=m,I.directionalLength=p,I.pointLength=f,I.spotLength=y,I.rectAreaLength=E,I.hemiLength=_,I.numSunShadows=v,I.numDirectionalShadows=w,I.numPointShadows=A,I.numSpotShadows=g,I.numSpotMaps=b,I.numLightProbes=O,n.version=_u++)}function l(c,d){let h=0,u=0,m=0,v=0,M=0,p=0;const f=d.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){const _=c[y];if(_.isSunLight){const w=n.sun[h];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(f),h++}else if(_.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),u++}else if(_.isSpotLight){const w=n.spot[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),v++}else if(_.isRectAreaLight){const w=n.rectArea[M];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(_.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(_.isPointLight){const w=n.point[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),m++}else if(_.isHemisphereLight){const w=n.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function La(e){const t=new xu(e),i=[],n=[],s=[];function r(h){d.camera=h,i.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):i.push(h)}function o(h){n.push(h)}function l(){t.setup(i),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(i,h)}const d={lightsArray:i,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mu(e){let t=new WeakMap;function i(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new La(e),t.set(s,[o])):r>=a.length?(o=new La(e),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:i,dispose:n}}var Su=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bu=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Eu=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Tu=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Da=new nt,pn=new L,Js=new L;function wu(e,t,i){let n=new Sn;const s=new Oe,r=new Oe,a=new at,o=new Yc,l=new $c,c={},d=i.maxTextureSize,h={0:1,1:0,2:2},u=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Su,fragmentShader:bu}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const v=new _t;v.setAttribute("position",new Ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Fe(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let f=this.type;this.render=function(A,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===2&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const R=e.getRenderTarget(),O=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),k=e.state;k.setBlending(0),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const K=f!==this.type;K&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=A.length;D<z;D++){const Z=A[D],B=Z.shadow;if(B===void 0){Ee("WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const le=B.getFrameExtents();s.multiply(le),r.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/le.x),s.x=r.x*le.x,B.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/le.y),s.y=r.y*le.y,B.mapSize.y=r.y));const X=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||K===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===3){if(Z.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Qt(s.x,s.y,{format:cs,type:_i,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),B.map.texture.name=Z.name+".shadowMap",B.map.depthTexture=new en(s.x,s.y,vs),B.map.depthTexture.name=Z.name+".shadowMapDepth",B.map.depthTexture.format=yn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Rt,B.map.depthTexture.magFilter=Rt}else Z.isPointLight?(B.map=new hr(s.x),B.map.depthTexture=new no(s.x,Pi)):(B.map=new Qt(s.x,s.y),B.map.depthTexture=new en(s.x,s.y,Pi)),B.map.depthTexture.name=Z.name+".shadowMap",B.map.depthTexture.format=yn,this.type===1?(B.map.depthTexture.compareFunction=X?518:515,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Rt,B.map.depthTexture.magFilter=Rt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Z.isPointLight!==!0&&B.updateMatrices(Z,b);const ne=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Ce=0;Ce<q;Ce++){const Y=B.getCamera(Ce);if(Z.isPointLight){const te=B.camera,_e=B.matrix,be=Z.distance||te.far;be!==te.far&&(te.far=be,te.updateProjectionMatrix()),pn.setFromMatrixPosition(Z.matrixWorld),te.position.copy(pn),Js.copy(te.position),Js.add(Eu[Ce]),te.up.copy(Tu[Ce]),te.lookAt(Js),te.updateMatrixWorld(),_e.makeTranslation(-pn.x,-pn.y,-pn.z),Da.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Da,te.coordinateSystem,te.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,Ce),e.clear();else{Ce===0&&(e.setRenderTarget(B.map),e.clear());const te=B.getViewport(Ce);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),k.viewport(a)}n=B.getFrustum(Ce),_(g,b,Y,Z,ne,this.type)}B.isPointLightShadow!==!0&&this.type===3&&y(B,b),B.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(R,O,I)};function y(A,g){const b=t.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new Qt(s.x,s.y,{format:cs,type:_i}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(g,null,b,u,M,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(g,null,b,m,M,null)}function E(A,g,b,R){let O=null;const I=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)O=I;else if(O=b.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const k=O.uuid,K=g.uuid;let D=c[k];D===void 0&&(D={},c[k]=D);let z=D[K];z===void 0&&(z=O.clone(),D[K]=z,g.addEventListener("dispose",w)),O=z}if(O.visible=g.visible,O.wireframe=g.wireframe,R===3?O.side=g.shadowSide!==null?g.shadowSide:g.side:O.side=g.shadowSide!==null?g.shadowSide:h[g.side],O.alphaMap=g.alphaMap,O.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,O.map=g.map,O.clipShadows=g.clipShadows,O.clippingPlanes=g.clippingPlanes,O.clipIntersection=g.clipIntersection,O.displacementMap=g.displacementMap,O.displacementScale=g.displacementScale,O.displacementBias=g.displacementBias,O.wireframeLinewidth=g.wireframeLinewidth,O.linewidth=g.linewidth,b.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const k=e.properties.get(O);k.light=b}return O}function _(A,g,b,R,O,I){if(A.visible===!1)return;if(A.layers.test(O)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===3)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const K=t.update(A),D=A.material;if(Array.isArray(D)){const z=K.groups;for(let Z=0,B=z.length;Z<B;Z++){const le=z[Z],X=D[le.materialIndex];if(X&&X.visible){const q=E(A,X,R,I);A.onBeforeShadow(e,A,g,b,K,q,le),e.renderBufferDirect(b,null,K,q,A,le),A.onAfterShadow(e,A,g,b,K,q,le)}}}else if(D.visible){const z=E(A,D,R,I);A.onBeforeShadow(e,A,g,b,K,z,null),e.renderBufferDirect(b,null,K,z,A,null),A.onAfterShadow(e,A,g,b,K,z,null)}}const k=A.children;for(let K=0,D=k.length;K<D;K++)_(k[K],g,b,R,O,I)}function w(A){A.target.removeEventListener("dispose",w);for(const g in c){const b=c[g],R=A.target.uuid;R in b&&(b[R].dispose(),delete b[R])}}}function Au(e,t){function i(){let C=!1;const W=new at;let j=null;const ie=new at(0,0,0,0);return{setMask:function(he){j!==he&&!C&&(e.colorMask(he,he,he,he),j=he)},setLocked:function(he){C=he},setClear:function(he,oe,Me,ee,Ie){Ie===!0&&(he*=ee,oe*=ee,Me*=ee),W.set(he,oe,Me,ee),ie.equals(W)===!1&&(e.clearColor(he,oe,Me,ee),ie.copy(W))},reset:function(){C=!1,j=null,ie.set(-1,0,0,0)}}}function n(){let C=!1,W=!1,j=null,ie=null,he=null;return{setReversed:function(oe){if(W!==oe){const Me=t.get("EXT_clip_control");oe?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),W=oe;const ee=he;he=null,this.setClear(ee)}},getReversed:function(){return W},setTest:function(oe){oe?de(e.DEPTH_TEST):Ue(e.DEPTH_TEST)},setMask:function(oe){j!==oe&&!C&&(e.depthMask(oe),j=oe)},setFunc:function(oe){if(W&&(oe=ec[oe]),ie!==oe){switch(oe){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ie=oe}},setLocked:function(oe){C=oe},setClear:function(oe){he!==oe&&(he=oe,W&&(oe=1-oe),e.clearDepth(oe))},reset:function(){C=!1,j=null,ie=null,he=null,W=!1}}}function s(){let C=!1,W=null,j=null,ie=null,he=null,oe=null,Me=null,ee=null,Ie=null;return{setTest:function(Re){C||(Re?de(e.STENCIL_TEST):Ue(e.STENCIL_TEST))},setMask:function(Re){W!==Re&&!C&&(e.stencilMask(Re),W=Re)},setFunc:function(Re,Ge,me){(j!==Re||ie!==Ge||he!==me)&&(e.stencilFunc(Re,Ge,me),j=Re,ie=Ge,he=me)},setOp:function(Re,Ge,me){(oe!==Re||Me!==Ge||ee!==me)&&(e.stencilOp(Re,Ge,me),oe=Re,Me=Ge,ee=me)},setLocked:function(Re){C=Re},setClear:function(Re){Ie!==Re&&(e.clearStencil(Re),Ie=Re)},reset:function(){C=!1,W=null,j=null,ie=null,he=null,oe=null,Me=null,ee=null,Ie=null}}}const r=new i,a=new n,o=new s;let l={};const c=new WeakMap;let d={},h={},u={},m=new WeakMap,v=[],M=null,p=!1,f=null,y=null,E=null,_=null,w=null,A=null,g=null,b=new Ve(0,0,0),R=0,O=!1,I=null,k=null,K=null,D=null,z=null;const Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,le=0;const X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=le>=1):X.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=le>=2);let q=null,ne={};const Ce=e.getParameter(e.SCISSOR_BOX),Y=e.getParameter(e.VIEWPORT),te=new at().fromArray(Ce),_e=new at().fromArray(Y);function be(C,W,j,ie){const he=new Uint8Array(4),oe=e.createTexture();e.bindTexture(C,oe),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Me=0;Me<j;Me++)C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY?e.texImage3D(W,0,e.RGBA,1,1,ie,0,e.RGBA,e.UNSIGNED_BYTE,he):e.texImage2D(W+Me,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,he);return oe}const Te={};Te[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),Te[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Te[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(e.DEPTH_TEST),a.setFunc(3),Lt(!1),lt(1),de(e.CULL_FACE),ot(0);function de(C){d[C]!==!0&&(e.enable(C),d[C]=!0)}function Ue(C){d[C]!==!1&&(e.disable(C),d[C]=!1)}function Xe(C,W){return u[C]!==W?(e.bindFramebuffer(C,W),u[C]=W,C===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=W),C===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=W),!0):!1}function we(C,W){let j=v,ie=!1;if(C){j=m.get(W),j===void 0&&(j=[],m.set(W,j));const he=C.textures;if(j.length!==he.length||j[0]!==e.COLOR_ATTACHMENT0){for(let oe=0,Me=he.length;oe<Me;oe++)j[oe]=e.COLOR_ATTACHMENT0+oe;j.length=he.length,ie=!0}}else j[0]!==e.BACK&&(j[0]=e.BACK,ie=!0);ie&&e.drawBuffers(j)}function pt(C){return M!==C?(e.useProgram(C),M=C,!0):!1}const Tt={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};Tt[103]=e.MIN,Tt[104]=e.MAX;const mt={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ot(C,W,j,ie,he,oe,Me,ee,Ie,Re){if(C===0){p===!0&&(Ue(e.BLEND),p=!1);return}if(p===!1&&(de(e.BLEND),p=!0),C!==5){if(C!==f||Re!==O){if((y!==100||w!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,w=100),Re)switch(C){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Pe("WebGLState: Invalid blending: ",C)}else switch(C){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",C)}E=null,_=null,A=null,g=null,b.set(0,0,0),R=0,f=C,O=Re}return}he=he||W,oe=oe||j,Me=Me||ie,(W!==y||he!==w)&&(e.blendEquationSeparate(Tt[W],Tt[he]),y=W,w=he),(j!==E||ie!==_||oe!==A||Me!==g)&&(e.blendFuncSeparate(mt[j],mt[ie],mt[oe],mt[Me]),E=j,_=ie,A=oe,g=Me),(ee.equals(b)===!1||Ie!==R)&&(e.blendColor(ee.r,ee.g,ee.b,Ie),b.copy(ee),R=Ie),f=C,O=!1}function Ct(C,W){C.side===2?Ue(e.CULL_FACE):de(e.CULL_FACE);let j=C.side===1;W&&(j=!j),Lt(j),C.blending===1&&C.transparent===!1?ot(0):ot(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const ie=C.stencilWrite;o.setTest(ie),ie&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Pt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):Ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(C){I!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),I=C)}function lt(C){C!==0?(de(e.CULL_FACE),C!==k&&(C===1?e.cullFace(e.BACK):C===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ue(e.CULL_FACE),k=C}function yt(C){C!==K&&(B&&e.lineWidth(C),K=C)}function Pt(C,W,j){C?(de(e.POLYGON_OFFSET_FILL),(D!==W||z!==j)&&(D=W,z=j,a.getReversed()&&(W=-W,j=-j),e.polygonOffset(W,j))):Ue(e.POLYGON_OFFSET_FILL)}function It(C){C?de(e.SCISSOR_TEST):Ue(e.SCISSOR_TEST)}function Bt(C){C===void 0&&(C=e.TEXTURE0+Z-1),q!==C&&(e.activeTexture(C),q=C)}function U(C,W,j){j===void 0&&(q===null?j=e.TEXTURE0+Z-1:j=q);let ie=ne[j];ie===void 0&&(ie={type:void 0,texture:void 0},ne[j]=ie),(ie.type!==C||ie.texture!==W)&&(q!==j&&(e.activeTexture(j),q=j),e.bindTexture(C,W||Te[C]),ie.type=C,ie.texture=W)}function Gt(){const C=ne[q];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ze(){try{e.compressedTexImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function ut(){try{e.compressedTexImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function fe(){try{e.texSubImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function je(){try{e.texSubImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function Le(){try{e.compressedTexSubImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function xt(){try{e.texStorage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function T(){try{e.texStorage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function x(){try{e.texImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function G(){try{e.texImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function Q(C){return h[C]!==void 0?h[C]:e.getParameter(C)}function $(C,W){h[C]!==W&&(e.pixelStorei(C,W),h[C]=W)}function re(C){te.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),te.copy(C))}function ae(C){_e.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),_e.copy(C))}function N(C,W){let j=c.get(W);j===void 0&&(j=new WeakMap,c.set(W,j));let ie=j.get(C);ie===void 0&&(ie=e.getUniformBlockIndex(W,C.name),e.uniformBlockBinding(W,ie,ie),j.set(C,ie))}function J(C,W,j){const ie=c.get(W).get(C);l[ie]!==j&&(e.bindBufferBase(e.UNIFORM_BUFFER,ie,j),l[ie]=j)}function ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},h={},q=null,ne={},u={},l={},m=new WeakMap,v=[],M=null,p=!1,f=null,y=null,E=null,_=null,w=null,A=null,g=null,b=new Ve(0,0,0),R=0,O=!1,I=null,k=null,K=null,D=null,z=null,te.set(0,0,e.canvas.width,e.canvas.height),_e.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ue,bindFramebuffer:Xe,drawBuffers:we,useProgram:pt,setBlending:ot,setMaterial:Ct,setFlipSided:Lt,setCullFace:lt,setLineWidth:yt,setPolygonOffset:Pt,setScissorTest:It,activeTexture:Bt,bindTexture:U,unbindTexture:Gt,compressedTexImage2D:Ze,compressedTexImage3D:ut,texImage2D:x,texImage3D:G,pixelStorei:$,getParameter:Q,updateUBOMapping:N,uniformBlockBinding:J,texStorage2D:xt,texStorage3D:T,texSubImage2D:fe,texSubImage3D:je,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Le,scissor:re,viewport:ae,reset:ve}}function Ru(e,t,i,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,d=new WeakMap,h=new Set;let u;const m=new WeakMap,v=new Set,M=new FinalizationRegistry(T=>v.delete(T));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,x){return p?new OffscreenCanvas(T,x):fs("canvas")}function y(T,x,G){let Q=1;const $=xt(T);if(($.width>G||$.height>G)&&(Q=G/Math.max($.width,$.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const re=Math.floor(Q*$.width),ae=Math.floor(Q*$.height);u===void 0&&(u=f(re,ae));const N=x?f(re,ae):u;return N.width=re,N.height=ae,N.getContext("2d").drawImage(T,0,0,re,ae),Ee("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+re+"x"+ae+")."),N}else return"data"in T&&Ee("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function E(T){return T.generateMipmaps}function _(T){e.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(T,x,G,Q,$,re=!1){if(T!==null){if(e[T]!==void 0)return e[T];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ae;Q&&(ae=t.get("EXT_texture_norm16"),ae||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=x;if(x===e.RED&&(G===e.FLOAT&&(N=e.R32F),G===e.HALF_FLOAT&&(N=e.R16F),G===e.UNSIGNED_BYTE&&(N=e.R8),G===e.UNSIGNED_SHORT&&ae&&(N=ae.R16_EXT),G===e.SHORT&&ae&&(N=ae.R16_SNORM_EXT)),x===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(N=e.R8UI),G===e.UNSIGNED_SHORT&&(N=e.R16UI),G===e.UNSIGNED_INT&&(N=e.R32UI),G===e.BYTE&&(N=e.R8I),G===e.SHORT&&(N=e.R16I),G===e.INT&&(N=e.R32I)),x===e.RG&&(G===e.FLOAT&&(N=e.RG32F),G===e.HALF_FLOAT&&(N=e.RG16F),G===e.UNSIGNED_BYTE&&(N=e.RG8),G===e.UNSIGNED_SHORT&&ae&&(N=ae.RG16_EXT),G===e.SHORT&&ae&&(N=ae.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(N=e.RG8UI),G===e.UNSIGNED_SHORT&&(N=e.RG16UI),G===e.UNSIGNED_INT&&(N=e.RG32UI),G===e.BYTE&&(N=e.RG8I),G===e.SHORT&&(N=e.RG16I),G===e.INT&&(N=e.RG32I)),x===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(N=e.RGB8UI),G===e.UNSIGNED_SHORT&&(N=e.RGB16UI),G===e.UNSIGNED_INT&&(N=e.RGB32UI),G===e.BYTE&&(N=e.RGB8I),G===e.SHORT&&(N=e.RGB16I),G===e.INT&&(N=e.RGB32I)),x===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(N=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(N=e.RGBA16UI),G===e.UNSIGNED_INT&&(N=e.RGBA32UI),G===e.BYTE&&(N=e.RGBA8I),G===e.SHORT&&(N=e.RGBA16I),G===e.INT&&(N=e.RGBA32I)),x===e.RGB&&(G===e.UNSIGNED_SHORT&&ae&&(N=ae.RGB16_EXT),G===e.SHORT&&ae&&(N=ae.RGB16_SNORM_EXT),G===e.UNSIGNED_INT_5_9_9_9_REV&&(N=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(N=e.R11F_G11F_B10F)),x===e.RGBA){const J=re?hs:He.getTransfer($);G===e.FLOAT&&(N=e.RGBA32F),G===e.HALF_FLOAT&&(N=e.RGBA16F),G===e.UNSIGNED_BYTE&&(N=J==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT&&ae&&(N=ae.RGBA16_EXT),G===e.SHORT&&ae&&(N=ae.RGBA16_SNORM_EXT),G===e.UNSIGNED_SHORT_4_4_4_4&&(N=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(N=e.RGB5_A1)}return(N===e.R16F||N===e.R32F||N===e.RG16F||N===e.RG32F||N===e.RGBA16F||N===e.RGBA32F)&&t.get("EXT_color_buffer_float"),N}function g(T,x){let G;return T?x===null||x===1014||x===1020?G=e.DEPTH24_STENCIL8:x===1015?G=e.DEPTH32F_STENCIL8:x===1012&&(G=e.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===1014||x===1020?G=e.DEPTH_COMPONENT24:x===1015?G=e.DEPTH_COMPONENT32F:x===1012&&(G=e.DEPTH_COMPONENT16),G}function b(T,x){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function R(T){const x=new WeakRef(T);n.get(T).__ref=x,v.add(x),M.register(T,x,x)}function O(T){const x=n.get(T).__ref;x!==void 0&&(v.delete(x),M.unregister(x))}function I(T){K(T.target)}function k(T){D(T.target)}function K(T){T.removeEventListener("dispose",I),O(T),Z(T),T.isVideoTexture&&d.delete(T),T.isHTMLTexture&&h.delete(T)}function D(T){T.removeEventListener("dispose",k),O(T),le(T)}function z(){for(const T of v){const x=T.deref();x!==void 0&&(x.isRenderTarget===!0?D(x):K(x))}v.clear(),h.clear()}function Z(T){const x=n.get(T);if(x.__webglInit===void 0)return;const G=T.source,Q=m.get(G);if(Q){const $=Q[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&B(T),Object.keys(Q).length===0&&m.delete(G)}n.remove(T)}function B(T){const x=n.get(T);e.deleteTexture(x.__webglTexture);const G=T.source,Q=m.get(G);delete Q[x.__cacheKey],a.memory.textures--}function le(T){const x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();const G=T.depthTexture;if(G&&G.renderTarget===T&&K(G),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let re=0;re<x.__webglFramebuffer[$].length;re++)e.deleteFramebuffer(x.__webglFramebuffer[$][re]);else e.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)e.deleteFramebuffer(x.__webglFramebuffer[$]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const Q=T.textures;for(let $=0,re=Q.length;$<re;$++){const ae=n.get(Q[$]);ae.__webglTexture&&(e.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(Q[$])}n.remove(T)}let X=0;function q(){X=0}function ne(){return X}function Ce(T){X=T}function Y(){const T=X;return T>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function te(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function _e(T,x){const G=n.get(T);if(T.isVideoTexture&&Ae(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){const Q=T.image;if(Q===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(G,T,x);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+x)}function be(T,x){const G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Ct(G,T,x);return}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+x)}function Te(T,x){const G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Ct(G,T,x);return}i.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+x)}function de(T,x){const G=n.get(T);if(T.version>0&&G.__version!==T.version){Lt(G,T,x);return}i.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+x)}const Ue={[er]:e.REPEAT,[li]:e.CLAMP_TO_EDGE,[tr]:e.MIRRORED_REPEAT},Xe={[Rt]:e.NEAREST,[tl]:e.NEAREST_MIPMAP_NEAREST,[il]:e.NEAREST_MIPMAP_LINEAR,[Yt]:e.LINEAR,[nl]:e.LINEAR_MIPMAP_NEAREST,[gs]:e.LINEAR_MIPMAP_LINEAR},we={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pt(T,x){if(x.type===1015&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===1006||x.magFilter===1007||x.magFilter===1005||x.magFilter===1008||x.minFilter===1006||x.minFilter===1007||x.minFilter===1005||x.minFilter===1008)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,Ue[x.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,Ue[x.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,Ue[x.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,Xe[x.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,Xe[x.minFilter]),x.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,we[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===1003||x.minFilter!==1005&&x.minFilter!==1008||x.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Tt(T,x){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",I),R(x));const Q=x.source;let $=m.get(Q);$===void 0&&($={},m.set(Q,$));const re=te(x);if(re!==T.__cacheKey){$[re]===void 0&&($[re]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,G=!0),$[re].usedTimes++;const ae=$[T.__cacheKey];ae!==void 0&&($[T.__cacheKey].usedTimes--,ae.usedTimes===0&&B(x)),T.__cacheKey=re,T.__webglTexture=$[re].texture}return G}function mt(T,x,G){return Math.floor(Math.floor(T/G)/x)}function ot(T,x,G,Q){const re=T.updateRanges;if(re.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,G,Q,x.data);else{re.sort((C,W)=>C.start-W.start);let ae=0;for(let C=1;C<re.length;C++){const W=re[ae],j=re[C],ie=W.start+W.count,he=mt(j.start,x.width,4),oe=mt(W.start,x.width,4);j.start<=ie+1&&he===oe&&mt(j.start+j.count-1,x.width,4)===he?W.count=Math.max(W.count,j.start+j.count-W.start):(++ae,re[ae]=j)}re.length=ae+1;const N=i.getParameter(e.UNPACK_ROW_LENGTH),J=i.getParameter(e.UNPACK_SKIP_PIXELS),ve=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let C=0,W=re.length;C<W;C++){const j=re[C],ie=Math.floor(j.start/4),he=Math.ceil(j.count/4),oe=ie%x.width,Me=Math.floor(ie/x.width),ee=he,Ie=1;i.pixelStorei(e.UNPACK_SKIP_PIXELS,oe),i.pixelStorei(e.UNPACK_SKIP_ROWS,Me),i.texSubImage2D(e.TEXTURE_2D,0,oe,Me,ee,Ie,G,Q,x.data)}T.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,N),i.pixelStorei(e.UNPACK_SKIP_PIXELS,J),i.pixelStorei(e.UNPACK_SKIP_ROWS,ve)}}function Ct(T,x,G){let Q=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=e.TEXTURE_3D);const $=Tt(T,x),re=x.source;i.bindTexture(Q,T.__webglTexture,e.TEXTURE0+G);const ae=n.get(re);if(re.version!==ae.__version||$===!0){if(i.activeTexture(e.TEXTURE0+G),!(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)){const ee=He.getPrimaries(He.workingColorSpace),Ie=x.colorSpace===""?null:He.getPrimaries(x.colorSpace),Re=x.colorSpace===""||ee===Ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let N=y(x.image,!1,s.maxTextureSize);N=Le(x,N);const J=r.convert(x.format,x.colorSpace),ve=r.convert(x.type);let C=A(x.internalFormat,J,ve,x.normalized,x.colorSpace,x.isVideoTexture);pt(Q,x);let W;const j=x.mipmaps,ie=x.isVideoTexture!==!0,he=ae.__version===void 0||$===!0,oe=re.dataReady,Me=b(x,N);if(x.isDepthTexture)C=g(x.format===ls,x.type),he&&(ie?i.texStorage2D(e.TEXTURE_2D,1,C,N.width,N.height):i.texImage2D(e.TEXTURE_2D,0,C,N.width,N.height,0,J,ve,null));else if(x.isDataTexture)if(j.length>0){ie&&he&&i.texStorage2D(e.TEXTURE_2D,Me,C,j[0].width,j[0].height);for(let ee=0,Ie=j.length;ee<Ie;ee++)W=j[ee],ie?oe&&i.texSubImage2D(e.TEXTURE_2D,ee,0,0,W.width,W.height,J,ve,W.data):i.texImage2D(e.TEXTURE_2D,ee,C,W.width,W.height,0,J,ve,W.data);x.generateMipmaps=!1}else ie?(he&&i.texStorage2D(e.TEXTURE_2D,Me,C,N.width,N.height),oe&&ot(x,N,J,ve)):i.texImage2D(e.TEXTURE_2D,0,C,N.width,N.height,0,J,ve,N.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ie&&he&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Me,C,j[0].width,j[0].height,N.depth);for(let ee=0,Ie=j.length;ee<Ie;ee++)if(W=j[ee],x.format!==1023)if(J!==null)if(ie){if(oe)if(x.layerUpdates.size>0){const Re=ha(W.width,W.height,x.format,x.type);for(const Ge of x.layerUpdates){const me=W.data.subarray(Ge*Re/W.data.BYTES_PER_ELEMENT,(Ge+1)*Re/W.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,Ge,W.width,W.height,1,J,me)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,W.width,W.height,N.depth,J,W.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ee,C,W.width,W.height,N.depth,0,W.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?oe&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,W.width,W.height,N.depth,J,ve,W.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ee,C,W.width,W.height,N.depth,0,J,ve,W.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ie&&he&&i.texStorage2D(e.TEXTURE_2D,Me,C,j[0].width,j[0].height);for(let ee=0,Ie=j.length;ee<Ie;ee++)W=j[ee],x.format!==1023?J!==null?ie?oe&&i.compressedTexSubImage2D(e.TEXTURE_2D,ee,0,0,W.width,W.height,J,W.data):i.compressedTexImage2D(e.TEXTURE_2D,ee,C,W.width,W.height,0,W.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?oe&&i.texSubImage2D(e.TEXTURE_2D,ee,0,0,W.width,W.height,J,ve,W.data):i.texImage2D(e.TEXTURE_2D,ee,C,W.width,W.height,0,J,ve,W.data)}else if(x.isDataArrayTexture)if(ie){if(he&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Me,C,N.width,N.height,N.depth),oe)if(x.layerUpdates.size>0){const ee=ha(N.width,N.height,x.format,x.type);for(const Ie of x.layerUpdates){const Re=N.data.subarray(Ie*ee/N.data.BYTES_PER_ELEMENT,(Ie+1)*ee/N.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ie,N.width,N.height,1,J,ve,Re)}x.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,J,ve,N.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,C,N.width,N.height,N.depth,0,J,ve,N.data);else if(x.isData3DTexture)ie?(he&&i.texStorage3D(e.TEXTURE_3D,Me,C,N.width,N.height,N.depth),oe&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,J,ve,N.data)):i.texImage3D(e.TEXTURE_3D,0,C,N.width,N.height,N.depth,0,J,ve,N.data);else if(x.isFramebufferTexture){if(he)if(ie)i.texStorage2D(e.TEXTURE_2D,Me,C,N.width,N.height);else{let ee=N.width,Ie=N.height;for(let Re=0;Re<Me;Re++)i.texImage2D(e.TEXTURE_2D,Re,C,ee,Ie,0,J,ve,null),ee>>=1,Ie>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){const ee=e.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),N.parentNode!==ee){ee.appendChild(N),h.add(x),ee.onpaint=Ie=>{const Re=Ie.changedElements;for(const Ge of h)Re.includes(Ge.image)&&(Ge.needsUpdate=!0)},ee.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,N);else{const Re=e.RGBA,Ge=e.RGBA,me=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Re,Ge,me,N)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(j.length>0){if(ie&&he){const ee=xt(j[0]);i.texStorage2D(e.TEXTURE_2D,Me,C,ee.width,ee.height)}for(let ee=0,Ie=j.length;ee<Ie;ee++)W=j[ee],ie?oe&&i.texSubImage2D(e.TEXTURE_2D,ee,0,0,J,ve,W):i.texImage2D(e.TEXTURE_2D,ee,C,J,ve,W);x.generateMipmaps=!1}else if(ie){if(he){const ee=xt(N);i.texStorage2D(e.TEXTURE_2D,Me,C,ee.width,ee.height)}oe&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,J,ve,N)}else i.texImage2D(e.TEXTURE_2D,0,C,J,ve,N);E(x)&&x.mipmapsAutoUpdate===!0&&_(Q),ae.__version=re.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Lt(T,x,G){if(x.image.length!==6)return;const Q=Tt(T,x),$=x.source;i.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+G);const re=n.get($);if($.version!==re.__version||Q===!0){i.activeTexture(e.TEXTURE0+G);const ae=He.getPrimaries(He.workingColorSpace),N=x.colorSpace===""?null:He.getPrimaries(x.colorSpace),J=x.colorSpace===""||ae===N?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ve=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,W=[];for(let me=0;me<6;me++)!ve&&!C?W[me]=y(x.image[me],!0,s.maxCubemapSize):W[me]=C?x.image[me].image:x.image[me],W[me]=Le(x,W[me]);const j=W[0],ie=r.convert(x.format,x.colorSpace),he=r.convert(x.type);let oe=A(x.internalFormat,ie,he,x.normalized,x.colorSpace);const Me=x.isVideoTexture!==!0,ee=re.__version===void 0||Q===!0,Ie=$.dataReady;let Re=b(x,j);pt(e.TEXTURE_CUBE_MAP,x);let Ge;if(x.isDepthTexture){if(oe=g(x.format===ls,x.type),ee)if(Me)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,oe,j.width,j.height);else for(let me=0;me<6;me++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,j.width,j.height,0,ie,he,null)}else if(ve){Me&&ee&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Re,oe,j.width,j.height);for(let me=0;me<6;me++){Ge=W[me].mipmaps;for(let et=0;et<Ge.length;et++){const tt=Ge[et];x.format!==1023?ie!==null?Me?Ie&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,et,0,0,tt.width,tt.height,ie,tt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,et,oe,tt.width,tt.height,0,tt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,et,0,0,tt.width,tt.height,ie,he,tt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,et,oe,tt.width,tt.height,0,ie,he,tt.data)}}}else{if(Ge=x.mipmaps,Me&&ee){Ge.length>0&&Re++;const me=xt(W[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Re,oe,me.width,me.height)}for(let me=0;me<6;me++)if(C){Me?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,W[me].width,W[me].height,ie,he,W[me].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,W[me].width,W[me].height,0,ie,he,W[me].data);for(let et=0;et<Ge.length;et++){const tt=Ge[et].image[me].image;Me?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,et+1,0,0,tt.width,tt.height,ie,he,tt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,et+1,oe,tt.width,tt.height,0,ie,he,tt.data)}}else{Me?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ie,he,W[me]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,ie,he,W[me]);for(let et=0;et<Ge.length;et++){const tt=Ge[et];Me?Ie&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,et+1,0,0,ie,he,tt.image[me]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,et+1,oe,ie,he,tt.image[me])}}}E(x)&&x.mipmapsAutoUpdate===!0&&_(e.TEXTURE_CUBE_MAP),re.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function lt(T,x,G,Q,$,re){const ae=r.convert(G.format,G.colorSpace),N=r.convert(G.type),J=A(G.internalFormat,ae,N,G.normalized,G.colorSpace),ve=n.get(x),C=n.get(G);if(C.__renderTarget=x,!ve.__hasExternalTextures){const W=Math.max(1,x.width>>re),j=Math.max(1,x.height>>re);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?i.texImage3D($,re,J,W,j,x.depth,0,ae,N,null):i.texImage2D($,re,J,W,j,0,ae,N,null)}i.bindFramebuffer(e.FRAMEBUFFER,T),je(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,$,C.__webglTexture,0,fe(x)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,$,C.__webglTexture,re),i.bindFramebuffer(e.FRAMEBUFFER,null)}function yt(T,x,G){if(e.bindRenderbuffer(e.RENDERBUFFER,T),x.depthBuffer){const Q=x.depthTexture,$=Q&&Q.isDepthTexture?Q.type:null,re=g(x.stencilBuffer,$),ae=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;je(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(x),re,x.width,x.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(x),re,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,re,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,T)}else{const Q=x.textures;for(let $=0;$<Q.length;$++){const re=Q[$],ae=r.convert(re.format,re.colorSpace),N=r.convert(re.type),J=A(re.internalFormat,ae,N,re.normalized,re.colorSpace);je(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(x),J,x.width,x.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(x),J,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,J,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Pt(T,x,G){const Q=x.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=n.get(x.depthTexture);$.__renderTarget=x;const re=Q?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||re.width!==x.width||re.height!==x.height)&&(re.width=x.width,re.height=x.height,x.depthTexture.needsUpdate=!0),Q?de(x.depthTexture,0):_e(x.depthTexture,0);const ae=$.__webglTexture,N=fe(x),J=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,ve=x.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===1026)je(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,J,ae,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,ve,J,ae,0);else if(x.depthTexture.format===1027)je(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,J,ae,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,ve,J,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(T){const x=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const Q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Q){const $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Q.removeEventListener("dispose",$)};Q.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=Q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let Q=0;Q<6;Q++)Pt(x.__webglFramebuffer[Q],T,Q);else T.texture.mipmaps.length>0?Pt(x.__webglFramebuffer[0],T,0):Pt(x.__webglFramebuffer,T,0);else if(G){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]===void 0)x.__webglDepthbuffer[Q]=e.createRenderbuffer(),yt(x.__webglDepthbuffer[Q],T,!1);else{const $=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,re)}}else if(T.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),yt(x.__webglDepthbuffer,T,!1);else{const Q=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,$)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(T,x,G){const Q=n.get(T);x!==void 0&&lt(Q.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&It(T)}function U(T){const x=T.texture,G=n.get(T),Q=n.get(x);T.addEventListener("dispose",k),R(T);const $=T.textures,re=T.isWebGLCubeRenderTarget===!0,ae=$.length>1;if(ae||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=x.version,a.memory.textures++),re){G.__webglFramebuffer=[];for(let N=0;N<6;N++)if(x.mipmaps.length>0){G.__webglFramebuffer[N]=[];for(let J=0;J<x.mipmaps.length;J++)G.__webglFramebuffer[N][J]=e.createFramebuffer()}else G.__webglFramebuffer[N]=e.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let N=0;N<x.mipmaps.length;N++)G.__webglFramebuffer[N]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(ae)for(let N=0,J=$.length;N<J;N++){const ve=n.get($[N]);ve.__webglTexture===void 0&&(ve.__webglTexture=e.createTexture(),a.memory.textures++)}if(T.samples>0&&je(T)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let N=0;N<$.length;N++){const J=$[N];G.__webglColorRenderbuffer[N]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[N]);const ve=r.convert(J.format,J.colorSpace),C=r.convert(J.type),W=A(J.internalFormat,ve,C,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),j=fe(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,W,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+N,e.RENDERBUFFER,G.__webglColorRenderbuffer[N])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),yt(G.__webglDepthRenderbuffer,T,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(re){i.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),pt(e.TEXTURE_CUBE_MAP,x);for(let N=0;N<6;N++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)lt(G.__webglFramebuffer[N][J],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,J);else lt(G.__webglFramebuffer[N],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);E(x)?_(e.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),i.unbindTexture()}else if(ae){for(let N=0,J=$.length;N<J;N++){const ve=$[N],C=n.get(ve);let W=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(W=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(W,C.__webglTexture),pt(W,ve),lt(G.__webglFramebuffer,T,ve,e.COLOR_ATTACHMENT0+N,W,0),E(ve)&&_(W)}i.unbindTexture()}else{let N=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(N=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(N,Q.__webglTexture),pt(N,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)lt(G.__webglFramebuffer[J],T,x,e.COLOR_ATTACHMENT0,N,J);else lt(G.__webglFramebuffer,T,x,e.COLOR_ATTACHMENT0,N,0);E(x)?_(N):x.mipmaps.length>0&&e.texParameteri(N,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),i.unbindTexture()}T.depthBuffer&&It(T)}function Gt(T){const x=T.textures;for(let G=0,Q=x.length;G<Q;G++){const $=x[G];if(E($)&&$.mipmapsAutoUpdate===!0){const re=w(T),ae=n.get($).__webglTexture;i.bindTexture(re,ae),_(re),i.unbindTexture()}}}const Ze=[];function ut(T){if(T.samples>0){if(je(T)===!1){const x=T.textures,G=T.width,Q=T.height;let $=e.COLOR_BUFFER_BIT;const re=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=n.get(T),N=x.length>1;if(N)for(let J=0;J<x.length;J++)i.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let J=0;J<x.length;J++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),N){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ae.__webglColorRenderbuffer[J]);const ve=n.get(x[J]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ve,0)}e.blitFramebuffer(0,0,G,Q,0,0,G,Q,$,e.NEAREST),l===!0&&(Ze.length=0,Ze.push(e.COLOR_ATTACHMENT0+J),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ze.push(re),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ze))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),N)for(let J=0;J<x.length;J++){i.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,ae.__webglColorRenderbuffer[J]);const ve=n.get(x[J]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.TEXTURE_2D,ve,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const x=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function fe(T){return Math.min(s.maxSamples,T.samples)}function je(T){const x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ae(T){const x=a.render.frame;d.get(T)!==x&&(d.set(T,x),T.update())}function Le(T,x){const G=T.colorSpace,Q=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!=="srgb-linear"&&G!==""&&(He.getTransfer(G)==="srgb"?(Q!==1023||$!==1009)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",G)),x}function xt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=q,this.getTextureUnits=ne,this.setTextureUnits=Ce,this.setTexture2D=_e,this.setTexture2DArray=be,this.setTexture3D=Te,this.setTextureCube=de,this.rebindTextures=Bt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=je,this.dispose=z}function Cu(e,t){function i(n,s=""){let r;const a=He.getTransfer(s);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a==="srgb")if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return a==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return r.COMPRESSED_R11_EAC;if(n===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return r.COMPRESSED_RG11_EAC;if(n===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return a==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]!==void 0?e[n]:null}return{convert:i}}var Pu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iu=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new so(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Li({vertexShader:Pu,fragmentShader:Iu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new po(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends Di{constructor(e,t){super();const i=this;let n=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,d=null,h=null,u=null,m=null;const v=typeof XRWebGLBinding<"u",M=new Lu,p={},f=t.getContextAttributes();let y=null,E=null;const _=[],w=[],A=new Oe;let g=null,b=null;const R=new qt;R.viewport=new at;const O=new qt;O.viewport=new at;const I=[R,O],k=new fd;let K=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=_[Y];return te===void 0&&(te=new Ds,_[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=_[Y];return te===void 0&&(te=new Ds,_[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=_[Y];return te===void 0&&(te=new Ds,_[Y]=te),te.getHandSpace()};function z(Y){const te=w.indexOf(Y.inputSource);if(te===-1)return;const _e=_[te];_e!==void 0&&(_e.update(Y.inputSource,Y.frame,l||r),_e.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Z(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",Z),n.removeEventListener("inputsourceschange",B);for(let Y=0;Y<_.length;Y++){const te=w[Y];te!==null&&(w[Y]=null,_[Y].disconnect(te))}K=null,D=null,M.reset();for(const Y in p)delete p[Y];if(e.setRenderTarget(y),u=null,h=null,d=null,n=null,E=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(A.width,A.height,!1),b!==null){const Y=b.camera;Y.fov=b.fov,Y.zoom=b.zoom,Y.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",Z),n.addEventListener("inputsourceschange",B),f.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,_e=null,be=null;f.depth&&(be=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=f.stencil?ls:yn,_e=f.stencil?ar:Pi);const Te={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Te),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new Qt(h.textureWidth,h.textureHeight,{format:os,type:vi,depthTexture:new en(h.textureWidth,h.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const te={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(n,t,te),n.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new Qt(u.framebufferWidth,u.framebufferHeight,{format:os,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await n.requestReferenceSpace(a),Ce.setContext(n),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function B(Y){for(let te=0;te<Y.removed.length;te++){const _e=Y.removed[te],be=w.indexOf(_e);be>=0&&(w[be]=null,_[be].disconnect(_e))}for(let te=0;te<Y.added.length;te++){const _e=Y.added[te];let be=w.indexOf(_e);if(be===-1){for(let de=0;de<_.length;de++)if(de>=w.length){w.push(_e),be=de;break}else if(w[de]===null){w[de]=_e,be=de;break}if(be===-1)break}const Te=_[be];Te&&Te.connect(_e)}}function le(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let te=Y.near,_e=Y.far;M.texture!==null&&(M.depthNear>0&&(te=M.depthNear),M.depthFar>0&&(_e=M.depthFar)),k.near=O.near=R.near=te,k.far=O.far=R.far=_e,(K!==k.near||D!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),K=k.near,D=k.far),k.layers.mask=Y.layers.mask|6,R.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;const be=Y.parent,Te=k.cameras;le(k,be);for(let de=0;de<Te.length;de++)le(Te[de],be);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),b===null&&Y.isPerspectiveCamera&&(b={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,k,be)};function X(Y,te,_e){_e===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(_e.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=xn*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&u===null))return o},this.setFoveation=function(Y){o=Y,h!==null&&(h.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(k)},this.getCameraTexture=function(Y){return p[Y]};let q=null;function ne(Y,te){if(c=te.getViewerPose(l||r),m=te,c!==null){const _e=c.views;u!==null&&(e.setRenderTargetFramebuffer(E,u.framebuffer),e.setRenderTarget(E));let be=!1;_e.length!==k.cameras.length&&(k.cameras.length=0,be=!0);for(let de=0;de<_e.length;de++){const Ue=_e[de];let Xe=null;if(u!==null)Xe=u.getViewport(Ue);else{const pt=d.getViewSubImage(h,Ue);Xe=pt.viewport,de===0&&(e.setRenderTargetTextures(E,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(E))}let we=I[de];we===void 0&&(we=new qt,we.layers.enable(de),we.viewport=new at,I[de]=we),we.matrix.fromArray(Ue.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ue.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),de===0&&(k.matrix.copy(we.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),be===!0&&k.cameras.push(we)}const Te=n.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const de=d.getDepthInformation(_e[0]);de&&de.isValid&&de.texture&&M.init(de,n.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let de=0;de<_e.length;de++){const Ue=_e[de].camera;if(Ue){let Xe=p[Ue];Xe||(Xe=new so,p[Ue]=Xe);const we=d.getCameraImage(Ue);Xe.sourceTexture=we}}}}for(let _e=0;_e<_.length;_e++){const be=w[_e],Te=_[_e];be!==null&&Te!==void 0&&Te.update(be,te,l||r)}q&&q(Y,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}const Ce=new wo;Ce.setAnimationLoop(ne),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},Nu=new nt,ko=new De;ko.set(-1,0,0,0,1,0,0,0,1);function Uu(e,t){function i(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,xo(e)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,E,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),d(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,_)):f.isMeshMatcapMaterial?(r(p,f),v(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),M(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,y,E):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,i(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,i(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,i(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===1&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,i(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===1&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,i(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,i(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const y=t.get(f),E=y.envMap,_=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Nu.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ko),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,i(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,E){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=E*.5,f.map&&(p.map.value=f.map,i(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,i(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,i(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,i(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function d(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,i(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===1&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function M(p,f){const y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ou(e,t,i,n){let s={},r={};function a(y,E){const _=E.program;n.uniformBlockBinding(y,_,s[y.id])}function o(y,E){let _=s[y.id];_===void 0&&(v(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",p));const w=E.program;n.updateUBOMapping(y,w);const A=t.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){const E=e.createBuffer(),_=y.__size,w=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,_,w),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(y){const E=s[y.id],_=y.uniforms,w=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let A=0,g=_.length;A<g;A++){const b=_[A];if(Array.isArray(b))for(let R=0,O=b.length;R<O;R++)d(b[R],A,R,w);else d(b,A,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(y,E,_,w){if(u(y,E,_,w)===!0){const A=y.__offset,g=y.value;if(Array.isArray(g)){let b=0;for(let R=0;R<g.length;R++){const O=g[R],I=M(O,!0);h(O,y.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,y.__data)}}function h(y,E,_){typeof y=="number"||typeof y=="boolean"?E[_]=y:y.isMatrix3?(E[_]=y.elements[0],E[_+1]=y.elements[1],E[_+2]=y.elements[2],E[_+3]=0,E[_+4]=y.elements[3],E[_+5]=y.elements[4],E[_+6]=y.elements[5],E[_+7]=0,E[_+8]=y.elements[6],E[_+9]=y.elements[7],E[_+10]=y.elements[8],E[_+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-_),_):y.toArray(E,_)}function u(y,E,_,w){const A=y.value,g=E+"_"+_;if(Array.isArray(A)){w[g]===void 0&&(w[g]=[]);const b=w[g];let R=!1;for(let O=0;O<A.length;O++)m(A[O],b,O)===!0&&(R=!0);return R}return m(A,w,g)}function m(y,E,_){if(E[_]===void 0)return typeof y=="number"||typeof y=="boolean"?E[_]=y:ArrayBuffer.isView(y)?E[_]=y.slice():E[_]=y.clone(),!0;{const w=E[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return E[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function v(y){const E=y.uniforms;let _=0;const w=16;for(let g=0,b=E.length;g<b;g++){const R=Array.isArray(E[g])?E[g]:[E[g]];for(let O=0,I=R.length;O<I;O++){const k=R[O],K=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(E[g])||Array.isArray(k.value);let z=_;for(let Z=0,B=K.length;Z<B;Z++){const le=M(K[Z],D),X=_%w,q=X%le.boundary,ne=X+q;_+=q,ne!==0&&w-ne<le.storage&&(_+=w-ne),Z===0&&(z=_),_+=le.storage}k.__data=new(k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array)((_-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}const A=_%w;return A>0&&(_+=w-A),y.__size=_,y.__cache={},this}function M(y,E){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){const E=y.target;E.removeEventListener("dispose",p),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(const y in s)e.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var ku=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jt=null;function Fu(){return jt===null&&(jt=new Fc(ku,16,16,cs,_i),jt.name="DFG_LUT",jt.minFilter=Yt,jt.magFilter=Yt,jt.wrapS=li,jt.wrapT=li,jt.generateMipmaps=!1,jt.needsUpdate=!0),jt}var Bu=class{constructor(e={}){const{canvas:t=Jl(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=vi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const v=u,M=new Set([Ga,Ba,Fa]),p=new Set([vi,Pi,Ua,ar,Oa,ka]),f=new Uint32Array(4),y=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let _=null,w=null;const A=[],g=[];let b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let O=!1,I=null,k=null,K=null,D=null;this._outputColorSpace=Kt;let z=0,Z=0,B=null,le=-1,X=null;const q=new at,ne=new at;let Ce=null;const Y=new Ve(0);let te=0,_e=t.width,be=t.height,Te=1,de=null,Ue=null;const Xe=new at(0,0,_e,be),we=new at(0,0,_e,be);let pt=!1;const Tt=new Sn,mt=new Gc;let ot=!1,Ct=!1;const Lt=new nt,lt=new L,yt=new at,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function Bt(){return B===null?Te:1}let U=i;function Gt(S,P){return t.getContext(S,P)}let Ze,ut,fe,je,Ae,Le,xt,T,x,G,Q,$,re,ae,N,J,ve,C,W,j,ie,he,oe;try{const S={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),U===null){const P="webgl2";if(U=Gt(P,S),U===null)throw Gt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(S){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Pe("WebGLRenderer: "+S.message),S}function Me(){Ze=new zd(U),Ze.init(),ie=new Cu(U,Ze),ut=new Id(U,Ze,e,ie),fe=new Au(U,Ze),ut.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),k=U.createFramebuffer(),K=U.createFramebuffer(),D=U.createFramebuffer(),je=new Xd(U),Ae=new fu,Le=new Ru(U,Ze,fe,Ae,ut,ie,je),xt=new Hd(R),T=new wd(U),he=new Cd(U,T),x=new Vd(U,T,je,he),G=new qd(U,x,T,he,je),C=new Kd(U,ut,Le),N=new Ld(Ae),Q=new uu(R,xt,Ze,ut,he,N),$=new Uu(R,Ae),re=new mu,ae=new Mu(Ze),ve=new Rd(R,xt,fe,G,m,o),J=new wu(R,G,ut),oe=new Ou(U,je,ut,fe),W=new Pd(U,Ze,je),j=new Wd(U,Ze,je),je.programs=Q.programs,R.capabilities=ut,R.extensions=Ze,R.properties=Ae,R.renderLists=re,R.shadowMap=J,R.state=fe,R.info=je}v!==1009&&(b=new $d(v,t.width,t.height,a,n,s));const ee=new Du(R,U);this.xr=ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=Ze.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ze.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(S){S!==void 0&&(Te=S,this.setSize(_e,be,!1))},this.getSize=function(S){return S.set(_e,be)},this.setSize=function(S,P,V=!0){if(ee.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=S,be=P,t.width=Math.floor(S*Te),t.height=Math.floor(P*Te),V===!0&&(t.style.width=S+"px",t.style.height=P+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,S,P)},this.getDrawingBufferSize=function(S){return S.set(_e*Te,be*Te).floor()},this.setDrawingBufferSize=function(S,P,V){_e=S,be=P,Te=V,t.width=Math.floor(S*V),t.height=Math.floor(P*V),this.setViewport(0,0,S,P)},this.setEffects=function(S){if(v===1009){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let P=0;P<S.length;P++)if(S[P].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(q)},this.getViewport=function(S){return S.copy(Xe)},this.setViewport=function(S,P,V,H){S.isVector4?Xe.set(S.x,S.y,S.z,S.w):Xe.set(S,P,V,H),fe.viewport(q.copy(Xe).multiplyScalar(Bt()).round())},this.getScissor=function(S){return S.copy(we)},this.setScissor=function(S,P,V,H){S.isVector4?we.set(S.x,S.y,S.z,S.w):we.set(S,P,V,H),fe.scissor(ne.copy(we).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(S){fe.setScissorTest(pt=S)},this.setOpaqueSort=function(S){de=S},this.setTransparentSort=function(S){Ue=S},this.getClearColor=function(S){return S.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(S=!0,P=!0,V=!0){let H=0;if(S){let F=!1;if(B!==null){const se=B.texture.format;F=M.has(se)}if(F){const se=B.texture.type,ue=p.has(se),ce=ve.getClearColor(),ge=ve.getClearAlpha(),Se=ce.r,ke=ce.g,ze=ce.b;ue?(f[0]=Se,f[1]=ke,f[2]=ze,f[3]=ge,U.clearBufferuiv(U.COLOR,0,f)):(y[0]=Se,y[1]=ke,y[2]=ze,y[3]=ge,U.clearBufferiv(U.COLOR,0,y))}else H|=U.COLOR_BUFFER_BIT}P&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),ve.dispose(),re.dispose(),ae.dispose(),Le.dispose(),Ae.dispose(),xt.dispose(),G.dispose(),x.dispose(),he.dispose(),oe.dispose(),Q.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",fr),ee.removeEventListener("sessionend",pr),yi.stop()};function Ie(S){S.preventDefault(),Dr("WebGLRenderer: Context Lost."),O=!0}function Re(){Dr("WebGLRenderer: Context Restored."),O=!1;const S=je.autoReset,P=J.enabled,V=J.autoUpdate,H=J.needsUpdate,F=J.type;Me(),je.autoReset=S,J.enabled=P,J.autoUpdate=V,J.needsUpdate=H,J.type=F}function Ge(S){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function me(S){const P=S.target;P.removeEventListener("dispose",me),et(P)}function et(S){tt(S),Ae.remove(S)}function tt(S){const P=Ae.get(S).programs;P!==void 0&&(P.forEach(function(V){Q.releaseProgram(V)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,P,V,H,F,se){P===null&&(P=Pt);const ue=F.isMesh&&F.matrixWorld.determinantAffine()<0,ce=Go(S,P,V,H,F);fe.setMaterial(H,ue);let ge=V.index,Se=1;if(H.wireframe===!0){if(ge=x.getWireframeAttribute(V),ge===void 0)return;Se=2}const ke=V.drawRange,ze=V.attributes.position;let ye=ke.start*Se,Ye=(ke.start+ke.count)*Se;se!==null&&(ye=Math.max(ye,se.start*Se),Ye=Math.min(Ye,(se.start+se.count)*Se)),ge!==null?(ye=Math.max(ye,0),Ye=Math.min(Ye,ge.count)):ze!=null&&(ye=Math.max(ye,0),Ye=Math.min(Ye,ze.count));const st=Ye-ye;if(st<0||st===1/0)return;he.setup(F,H,ce,V,ge);let Je,Ke=W;if(ge!==null&&(Je=T.get(ge),Ke=j,Ke.setIndex(Je)),F.isMesh)H.wireframe===!0?(fe.setLineWidth(H.wireframeLinewidth*Bt()),Ke.setMode(U.LINES)):Ke.setMode(U.TRIANGLES);else if(F.isLine){let Mt=H.linewidth;Mt===void 0&&(Mt=1),fe.setLineWidth(Mt*Bt()),F.isLineSegments?Ke.setMode(U.LINES):F.isLineLoop?Ke.setMode(U.LINE_LOOP):Ke.setMode(U.LINE_STRIP)}else F.isPoints?Ke.setMode(U.POINTS):F.isSprite&&Ke.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))Ke.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Mt=F._multiDrawStarts,xe=F._multiDrawCounts,Dt=F._multiDrawCount,$e=ge?T.get(ge).bytesPerElement:1,xi=Ae.get(H).currentProgram.getUniforms();for(let St=0;St<Dt;St++)xi.setValue(U,"_gl_DrawID",St),Ke.render(Mt[St]/$e,xe[St])}else if(F.isInstancedMesh)Ke.renderInstances(ye,st,F.count);else if(V.isInstancedBufferGeometry){const Mt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,xe=Math.min(V.instanceCount,Mt);Ke.renderInstances(ye,st,xe)}else Ke.render(ye,st)};function ur(S,P,V,H){I!==null&&S.isNodeMaterial&&I.setObject(H,S),ot===!0&&N.setState(S,V,!1),S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=1,S.needsUpdate=!0,rn(S,P,H),S.side=0,S.needsUpdate=!0,rn(S,P,H),S.side=2):rn(S,P,H)}this.compile=function(S,P,V=null){V===null&&(V=S),I!==null&&I.renderStart(S,P,V),w=ae.get(V),w.init(P),g.push(w),V.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(w.pushLight(F),F.castShadow&&w.pushShadow(F))}),S!==V&&S.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(w.pushLight(F),F.castShadow&&w.pushShadow(F))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Ct=this.localClippingEnabled,ot=N.init(this.clippingPlanes,Ct),ot===!0&&N.setGlobalState(this.clippingPlanes,P),I!==null&&J.render(w.state.shadowsArray,V,P);const H=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const se=F.material;if(se)if(Array.isArray(se))for(let ue=0;ue<se.length;ue++){const ce=se[ue];ur(ce,V,P,F),H.add(ce)}else ur(se,V,P,F),H.add(se)}),w=g.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(S,P,V=null){const H=this.compile(S,P,V);return new Promise(F=>{function se(){if(H.forEach(function(ue){const ce=Ae.get(ue).currentProgram;(ce===void 0||ce.isReady())&&H.delete(ue)}),H.size===0){F(S);return}setTimeout(se,10)}Ze.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Ss=null;function Fo(S){Ss&&Ss(S)}function fr(){yi.stop()}function pr(){yi.start()}const yi=new wo;yi.setAnimationLoop(Fo),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(S){Ss=S,ee.setAnimationLoop(S),S===null?yi.stop():yi.start()},ee.addEventListener("sessionstart",fr),ee.addEventListener("sessionend",pr),this.render=function(S,P){if(P!==void 0&&P.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;I!==null&&I.renderStart(S,P);const V=ee.enabled===!0&&ee.isPresenting===!0,H=b!==null&&(B===null||V)&&b.begin(R,B);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(P),P=ee.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,P,B),w=ae.get(S,g.length),w.init(P),w.state.textureUnits=Le.getTextureUnits(),g.push(w),Lt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?mt.setFromArrayCamera(P):Tt.setFromProjectionMatrix(Lt,Ii,P.reversedDepth),Ct=this.localClippingEnabled,ot=N.init(this.clippingPlanes,Ct),_=re.get(S,A.length),_.init(),A.push(_),this.info.render.frame++,ee.enabled===!0&&ee.isPresenting===!0){const se=R.xr.getDepthSensingMesh();se!==null&&bs(se,P,-1/0,R.sortObjects)}bs(S,P,0,R.sortObjects),_.finish(),I!==null&&I.updateLights(w.state.lightsArray),R.sortObjects===!0&&_.sort(de,Ue),It=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,It&&ve.addToRenderList(_,S),this.info.autoReset===!0&&this.info.reset(),ot===!0&&N.beginShadows();const F=w.state.shadowsArray;if(J.render(F,S,P),ot===!0&&N.endShadows(),(H&&b.hasRenderPass())===!1){const se=_.opaque,ue=_.transmissive;if(w.setupLights(),P.isArrayCamera){const ce=P.cameras;if(ue.length>0)for(let ge=0,Se=ce.length;ge<Se;ge++)gr(se,ue,S,ce[ge]);It&&ve.render(S);for(let ge=0,Se=ce.length;ge<Se;ge++){const ke=ce[ge];mr(_,S,ke,ke.viewport)}}else ue.length>0&&gr(se,ue,S,P),It&&ve.render(S),mr(_,S,P)}B!==null&&Z===0&&(Le.updateMultisampleRenderTarget(B),Le.updateRenderTargetMipmap(B)),H&&b.end(R),S.isScene===!0&&S.onAfterRender(R,S,P),he.resetDefaultState(),le=-1,X=null,g.pop(),g.length>0?(w=g[g.length-1],Le.setTextureUnits(w.state.textureUnits),ot===!0&&N.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?_=A[A.length-1]:_=null,I!==null&&I.renderEnd()};function bs(S,P,V,H){if(S.visible===!1)return;if(S.layers.test(P.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(P);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){const se=P.isArrayCamera?mt:Tt;if(!S.frustumCulled||S.intersectsFrustum(se)){H&&yt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Lt);const ue=G.update(S),ce=S.material;ce.visible&&_.push(S,ue,ce,V,yt.z,null,P)}}else if(S.isMesh||S.isLine||S.isPoints){const se=P.isArrayCamera?mt:Tt;if(!S.frustumCulled||S.intersectsFrustum(se)){const ue=G.update(S),ce=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),yt.copy(S.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),yt.copy(ue.boundingSphere.center)),yt.applyMatrix4(S.matrixWorld).applyMatrix4(Lt)),Array.isArray(ce)){const ge=ue.groups;for(let Se=0,ke=ge.length;Se<ke;Se++){const ze=ge[Se],ye=ce[ze.materialIndex];ye&&ye.visible&&_.push(S,ue,ye,V,yt.z,ze,P)}}else ce.visible&&_.push(S,ue,ce,V,yt.z,null,P)}}}const F=S.children;for(let se=0,ue=F.length;se<ue;se++)bs(F[se],P,V,H)}function mr(S,P,V,H){const{opaque:F,transmissive:se,transparent:ue}=S;w.setupLightsView(V),ot===!0&&N.setGlobalState(R.clippingPlanes,V),H&&fe.viewport(q.copy(H)),F.length>0&&Cn(F,P,V),se.length>0&&Cn(se,P,V),ue.length>0&&Cn(ue,P,V),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function gr(S,P,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){const ze=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new Qt(1,1,{generateMipmaps:!0,type:ze?_i:vi,minFilter:gs,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}const F=w.state.transmissionRenderTarget[H.id],se=H.viewport||q;F.setSize(se.z*R.transmissionResolutionScale,se.w*R.transmissionResolutionScale);const ue=R.getRenderTarget(),ce=R.getActiveCubeFace(),ge=R.getActiveMipmapLevel();R.setRenderTarget(F),R.getClearColor(Y),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),It&&ve.render(V);const Se=R.toneMapping;R.toneMapping=0;const ke=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),ot===!0&&N.setGlobalState(R.clippingPlanes,H),Cn(S,V,H),Le.updateMultisampleRenderTarget(F),Le.updateRenderTargetMipmap(F),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ye=0,Ye=P.length;ye<Ye;ye++){const{object:st,geometry:Je,material:Ke,group:Mt}=P[ye];if(Ke.side===2&&st.layers.test(H.layers)){const xe=Ke.side;Ke.side=1,Ke.needsUpdate=!0,vr(st,V,H,Je,Ke,Mt),Ke.side=xe,Ke.needsUpdate=!0,ze=!0}}ze===!0&&(Le.updateMultisampleRenderTarget(F),Le.updateRenderTargetMipmap(F))}R.setRenderTarget(ue,ce,ge),R.setClearColor(Y,te),ke!==void 0&&(H.viewport=ke),R.toneMapping=Se}function Cn(S,P,V){const H=P.isScene===!0?P.overrideMaterial:null;for(let F=0,se=S.length;F<se;F++){const ue=S[F],{object:ce,geometry:ge,group:Se}=ue;let ke=ue.material;ke.allowOverride===!0&&H!==null&&(ke=H),ce.layers.test(V.layers)&&vr(ce,P,V,ge,ke,Se)}}function vr(S,P,V,H,F,se){I!==null&&F.isNodeMaterial&&I.setObject(S,F),S.onBeforeRender(R,P,V,H,F,se),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(R,P,V,H,S,se),F.transparent===!0&&F.side===2&&F.forceSinglePass===!1?(F.side=1,F.needsUpdate=!0,R.renderBufferDirect(V,P,H,F,S,se),F.side=0,F.needsUpdate=!0,R.renderBufferDirect(V,P,H,F,S,se),F.side=2):R.renderBufferDirect(V,P,H,F,S,se),S.onAfterRender(R,P,V,H,F,se)}function _r(S){let P=0;for(const V of S)V.texture!==null&&P++;return P}function rn(S,P,V){P.isScene!==!0&&(P=Pt);const H=Ae.get(S),F=w.state.lights,se=w.state.shadowsArray,ue=F.state.version,ce=Q.getParameters(S,F.state,se,P,V,w.state.lightProbeGridArray),ge=Q.getProgramCacheKey(ce);let Se=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?P.environment:null,H.fog=P.fog;const ke=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=xt.get(S.envMap||H.environment,ke),H.envMapRotation=H.environment!==null&&S.envMap===null?P.environmentRotation:S.envMapRotation,Se===void 0&&(S.addEventListener("dispose",me),Se=new Map,H.programs=Se,H.programVariants=new Map);let ze=Se.get(ge);if(ze!==void 0){if(H.currentProgram===ze&&H.lightsStateVersion===ue)return xr(S,ce),ze}else ce.uniforms=Q.getUniforms(S),I!==null&&S.isNodeMaterial&&I.build(S,V,ce),S.onBeforeCompile(ce,R),ze=Q.acquireProgram(ce,ge),Se.set(ge,ze),H.uniforms=ce.uniforms;const ye=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ye.clippingPlanes=N.uniform),xr(S,ce),H.needsLights=zo(S),H.lightsStateVersion=ue,H.needsLights&&(ye.ambientLightColor.value=F.state.ambient,ye.lightProbe.value=F.state.probe,ye.sunLights.value=F.state.sun,ye.sunLightShadows.value=F.state.sunShadow,ye.directionalLights.value=F.state.directional,ye.directionalLightShadows.value=F.state.directionalShadow,ye.spotLights.value=F.state.spot,ye.spotLightShadows.value=F.state.spotShadow,ye.rectAreaLights.value=F.state.rectArea,ye.ltc_1.value=F.state.rectAreaLTC1,ye.ltc_2.value=F.state.rectAreaLTC2,ye.pointLights.value=F.state.point,ye.pointLightShadows.value=F.state.pointShadow,ye.hemisphereLights.value=F.state.hemi,ye.sunShadowMatrix.value=F.state.sunShadowMatrix,ye.sunShadowCascade.value=F.state.sunShadowCascade,ye.directionalShadowMatrix.value=F.state.directionalShadowMatrix,ye.spotLightMatrix.value=F.state.spotLightMatrix,ye.spotLightMap.value=F.state.spotLightMap,ye.pointShadowMatrix.value=F.state.pointShadowMatrix),H.numLightProbeGrids=_r(w.state.lightProbeGridArray),H.currentProgram=ze,H.uniformsList=null,ze}function Bo(S,P,V,H,F){const se=Ae.get(S),ue=se.currentProgram.id+","+H+","+F;let ce=se.programVariants.get(ue);return ce===void 0?(ce=rn(S,P,V),se.programVariants.set(ue,ce)):(se.currentProgram=ce,se.uniformsList=null,se.outputColorSpace=H,se.toneMapping=F),ce}function yr(S){if(S.uniformsList===null){const P=S.currentProgram.getUniforms();S.uniformsList=rs.seqWithValue(P.seq,S.uniforms)}return S.uniformsList}function xr(S,P){const V=Ae.get(S);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Go(S,P,V,H,F){P.isScene!==!0&&(P=Pt),Le.resetTextureUnits();const se=P.fog,ue=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?P.environment:null,ce=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:He.workingColorSpace,ge=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Se=xt.get(H.envMap||ue,ge),ke=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ze=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ye=!!V.morphAttributes.position,Ye=!!V.morphAttributes.normal,st=!!V.morphAttributes.color;let Je=0;H.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Je=R.toneMapping);const Ke=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Mt=Ke!==void 0?Ke.length:0,xe=Ae.get(H),Dt=w.state.lights;if(ot===!0&&(Ct===!0||S!==X)){const Qe=S===X&&H.id===le;N.setState(H,S,Qe)}let $e=!1,xi=!1;H.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==Dt.state.version||F.isBatchedMesh&&xe.batching===!1||!F.isBatchedMesh&&xe.batching===!0||F.isBatchedMesh&&xe.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&xe.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&xe.instancing===!1||!F.isInstancedMesh&&xe.instancing===!0||F.isSkinnedMesh&&xe.skinning===!1||!F.isSkinnedMesh&&xe.skinning===!0||F.isInstancedMesh&&xe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&xe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&xe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&xe.instancingMorph===!1&&F.morphTexture!==null||xe.envMap!==Se||H.fog===!0&&xe.fog!==se||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==N.numPlanes||xe.numIntersection!==N.numIntersection)||xe.vertexAlphas!==ke||xe.vertexTangents!==ze||xe.morphTargets!==ye||xe.morphNormals!==Ye||xe.morphColors!==st||xe.morphTargetsCount!==Mt||xe.numLightProbeGrids!==_r(w.state.lightProbeGridArray)?$e=!0:(xe.outputColorSpace!==ce||xe.toneMapping!==Je)&&(xi=!0):($e=!0,xe.__version=H.version);let St=xe.currentProgram;($e===!0||xi===!0)&&(St=xi===!0?Bo(H,P,F,ce,Je):rn(H,P,F),I&&H.isNodeMaterial&&I.onUpdateProgram(H,St,xe));let Pn=!1,di=!1,Mi=!1;const We=St.getUniforms(),gt=xe.uniforms;if(fe.useProgram(St.program)&&(Pn=!0,di=!0,Mi=!0),H.id!==le&&(le=H.id,di=!0),Pn||X!==S){fe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),We.setValue(U,"projectionMatrix",S.projectionMatrix),We.setValue(U,"viewMatrix",S.matrixWorldInverse);const Qe=We.map.cameraPosition;Qe!==void 0&&Qe.setValue(U,lt.setFromMatrixPosition(S.matrixWorld)),ut.logarithmicDepthBuffer&&We.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&We.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),X!==S&&(X=S,di=!0,Mi=!0)}if(xe.needsLights&&(Dt.state.sunShadowMap.length>0&&We.setValue(U,"sunShadowMap",Dt.state.sunShadowMap,Le),Dt.state.directionalShadowMap.length>0&&We.setValue(U,"directionalShadowMap",Dt.state.directionalShadowMap,Le),Dt.state.spotShadowMap.length>0&&We.setValue(U,"spotShadowMap",Dt.state.spotShadowMap,Le),Dt.state.pointShadowMap.length>0&&We.setValue(U,"pointShadowMap",Dt.state.pointShadowMap,Le)),F.isSkinnedMesh){We.setOptional(U,F,"bindMatrix"),We.setOptional(U,F,"bindMatrixInverse");const Qe=F.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),We.setValue(U,"boneTexture",Qe.boneTexture,Le))}F.isBatchedMesh&&(We.setOptional(U,F,"batchingTexture"),We.setValue(U,"batchingTexture",F._matricesTexture,Le),We.setOptional(U,F,"batchingIdTexture"),We.setValue(U,"batchingIdTexture",F._indirectTexture,Le),We.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&We.setValue(U,"batchingColorTexture",F._colorsTexture,Le));const Ht=V.morphAttributes;if((Ht.position!==void 0||Ht.normal!==void 0||Ht.color!==void 0)&&C.update(F,V,St),(di||xe.receiveShadow!==F.receiveShadow)&&(xe.receiveShadow=F.receiveShadow,We.setValue(U,"receiveShadow",F.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&P.environment!==null&&(gt.envMapIntensity.value=P.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=Fu()),di){if(We.setValue(U,"toneMappingExposure",R.toneMappingExposure),xe.needsLights&&Ho(gt,Mi),se&&H.fog===!0&&$.refreshFogUniforms(gt,se),$.refreshMaterialUniforms(gt,H,Te,be,w.state.transmissionRenderTarget[S.id]),xe.needsLights&&xe.numLightProbeGrids>0){const Qe=E;let wt=0;for(const ti of w.state.lightProbeGridArray)ti.texture!==null&&(Qe.textures[wt]=ti.texture,Qe.min[wt]=ti.boundingBox.min,Qe.max[wt]=ti.boundingBox.max,Qe.resolution[wt]=ti.resolution,wt++);for(const ti in Qe)Qe[ti].length=wt;gt.probesSH.value=Qe.textures,gt.probesMin.value=Qe.min,gt.probesMax.value=Qe.max,gt.probesResolution.value=Qe.resolution}rs.upload(U,yr(xe),gt,Le)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(rs.upload(U,yr(xe),gt,Le),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&We.setValue(U,"center",F.center),We.setValue(U,"modelViewMatrix",F.modelViewMatrix),We.setValue(U,"normalMatrix",F.normalMatrix),We.setValue(U,"modelMatrix",F.matrixWorld),H.uniformsGroups!==void 0){const Qe=H.uniformsGroups;for(let wt=0,ti=Qe.length;wt<ti;wt++){const Sr=Qe[wt];oe.update(Sr,St),oe.bind(Sr,St)}}return St}function Ho(S,P){S.ambientLightColor.needsUpdate=P,S.lightProbe.needsUpdate=P,S.sunLights.needsUpdate=P,S.sunLightShadows.needsUpdate=P,S.directionalLights.needsUpdate=P,S.directionalLightShadows.needsUpdate=P,S.pointLights.needsUpdate=P,S.pointLightShadows.needsUpdate=P,S.spotLights.needsUpdate=P,S.spotLightShadows.needsUpdate=P,S.rectAreaLights.needsUpdate=P,S.hemisphereLights.needsUpdate=P}function zo(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(S,P,V){const H=Ae.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ae.get(S.texture).__webglTexture=P,Ae.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,P){const V=Ae.get(S);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(S,P=0,V=0){B=S,z=P,Z=V;let H=null,F=!1,se=!1;if(S){const ue=Ae.get(S);if(ue.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(U.FRAMEBUFFER,ue.__webglFramebuffer),q.copy(S.viewport),ne.copy(S.scissor),Ce=S.scissorTest,fe.viewport(q),fe.scissor(ne),fe.setScissorTest(Ce),le=-1;return}else if(ue.__webglFramebuffer===void 0)Le.setupRenderTarget(S);else if(ue.__hasExternalTextures)Le.rebindTextures(S,Ae.get(S.texture).__webglTexture,Ae.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Se=S.depthTexture;if(ue.__boundDepthTexture!==Se){if(Se!==null&&Ae.has(Se)&&(S.width!==Se.image.width||S.height!==Se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(S)}}const ce=S.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(se=!0);const ge=Ae.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ge[P])?H=ge[P][V]:H=ge[P],F=!0):S.samples>0&&Le.useMultisampledRTT(S)===!1?H=Ae.get(S).__webglMultisampledFramebuffer:Array.isArray(ge)?H=ge[V]:H=ge,q.copy(S.viewport),ne.copy(S.scissor),Ce=S.scissorTest}else q.copy(Xe).multiplyScalar(Te).floor(),ne.copy(we).multiplyScalar(Te).floor(),Ce=pt;if(V!==0&&(H=k),fe.bindFramebuffer(U.FRAMEBUFFER,H)&&fe.drawBuffers(S,H),fe.viewport(q),fe.scissor(ne),fe.setScissorTest(Ce),F){const ue=Ae.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,ue.__webglTexture,V)}else if(se){const ue=P;for(let ce=0;ce<S.textures.length;ce++){const ge=Ae.get(S.textures[ce]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ce,ge.__webglTexture,V,ue)}}else if(S!==null&&V!==0){const ue=Ae.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ue.__webglTexture,V)}le=-1};function Mr(S){const P=Ae.get(S);return(P.__readFormat!==S.format||P.__readType!==S.type)&&(P.__readFormat=S.format,P.__readType=S.type,P.__formatReadable=ut.textureFormatReadable(S.format),P.__typeReadable=ut.textureTypeReadable(S.type)),P}this.readRenderTargetPixels=function(S,P,V,H,F,se,ue,ce=0){if(!(S&&S.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ae.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(ge=ge[ue],Array.isArray(ge)&&(ge=ge[0])),ge){fe.bindFramebuffer(U.FRAMEBUFFER,ge);try{const Se=S.textures[ce],ke=Se.format,ze=Se.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);const ye=Mr(Se);if(ye.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=S.width-H&&V>=0&&V<=S.height-F&&U.readPixels(P,V,H,F,ie.convert(ke),ie.convert(ze),se)}finally{const Se=B!==null?Ae.get(B).__webglFramebuffer:null;fe.bindFramebuffer(U.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(S,P,V,H,F,se,ue,ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ae.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(ge=ge[ue],Array.isArray(ge)&&(ge=ge[0])),ge)if(P>=0&&P<=S.width-H&&V>=0&&V<=S.height-F){fe.bindFramebuffer(U.FRAMEBUFFER,ge);const Se=S.textures[ce],ke=Se.format,ze=Se.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);const ye=Mr(Se);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ye),U.bufferData(U.PIXEL_PACK_BUFFER,se.byteLength,U.STREAM_READ),U.readPixels(P,V,H,F,ie.convert(ke),ie.convert(ze),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const st=B!==null?Ae.get(B).__webglFramebuffer:null;fe.bindFramebuffer(U.FRAMEBUFFER,st);const Je=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ql(U,Je,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ye),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,se),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ye),U.deleteSync(Je),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,P=null,V=0){const H=Math.pow(2,-V),F=Math.floor(S.image.width*H),se=Math.floor(S.image.height*H),ue=P!==null?P.x:0,ce=P!==null?P.y:0;Le.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,ue,ce,F,se),fe.unbindTexture()},this.copyTextureToTexture=function(S,P,V=null,H=null,F=0,se=0){let ue,ce,ge,Se,ke,ze,ye,Ye,st;const Je=S.isCompressedTexture?S.mipmaps[se]:S.image;if(V!==null)ue=V.max.x-V.min.x,ce=V.max.y-V.min.y,ge=V.isBox3?V.max.z-V.min.z:1,Se=V.min.x,ke=V.min.y,ze=V.isBox3?V.min.z:0;else{const We=Math.pow(2,-F);ue=Math.floor(Je.width*We),ce=Math.floor(Je.height*We),S.isDataArrayTexture?ge=Je.depth:S.isData3DTexture?ge=Math.floor(Je.depth*We):ge=1,Se=0,ke=0,ze=0}H!==null?(ye=H.x,Ye=H.y,st=H.z):(ye=0,Ye=0,st=0);const Ke=ie.convert(P.format),Mt=ie.convert(P.type);let xe;P.isData3DTexture?(Le.setTexture3D(P,0),xe=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Le.setTexture2DArray(P,0),xe=U.TEXTURE_2D_ARRAY):(Le.setTexture2D(P,0),xe=U.TEXTURE_2D),fe.activeTexture(U.TEXTURE0),fe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),fe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),fe.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);const Dt=fe.getParameter(U.UNPACK_ROW_LENGTH),$e=fe.getParameter(U.UNPACK_IMAGE_HEIGHT),xi=fe.getParameter(U.UNPACK_SKIP_PIXELS),St=fe.getParameter(U.UNPACK_SKIP_ROWS),Pn=fe.getParameter(U.UNPACK_SKIP_IMAGES);fe.pixelStorei(U.UNPACK_ROW_LENGTH,Je.width),fe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Je.height),fe.pixelStorei(U.UNPACK_SKIP_PIXELS,Se),fe.pixelStorei(U.UNPACK_SKIP_ROWS,ke),fe.pixelStorei(U.UNPACK_SKIP_IMAGES,ze);const di=S.isDataArrayTexture||S.isData3DTexture,Mi=P.isDataArrayTexture||P.isData3DTexture;if(S.isDepthTexture){const We=Ae.get(S),gt=Ae.get(P),Ht=Ae.get(We.__renderTarget),Qe=Ae.get(gt.__renderTarget);fe.bindFramebuffer(U.READ_FRAMEBUFFER,Ht.__webglFramebuffer),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let wt=0;wt<ge;wt++)di&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(S).__webglTexture,F,ze+wt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(P).__webglTexture,se,st+wt)),U.blitFramebuffer(Se,ke,Se+ue,ke+ce,ye,Ye,ye+ue,Ye+ce,U.DEPTH_BUFFER_BIT,U.NEAREST);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(F!==0||S.isRenderTargetTexture||Ae.has(S)){const We=Ae.get(S),gt=Ae.get(P);fe.bindFramebuffer(U.READ_FRAMEBUFFER,K),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,D);for(let Ht=0;Ht<ge;Ht++)di?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.__webglTexture,F,ze+Ht):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,We.__webglTexture,F),Mi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.__webglTexture,se,st+Ht):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,se),F!==0?U.blitFramebuffer(Se,ke,Se+ue,ke+ce,ye,Ye,ye+ue,Ye+ce,U.COLOR_BUFFER_BIT,U.NEAREST):Mi?U.copyTexSubImage3D(xe,se,ye,Ye,st+Ht,Se,ke,ue,ce):U.copyTexSubImage2D(xe,se,ye,Ye,Se,ke,ue,ce);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Mi?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(xe,se,ye,Ye,st,ue,ce,ge,Ke,Mt,Je.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(xe,se,ye,Ye,st,ue,ce,ge,Ke,Je.data):U.texSubImage3D(xe,se,ye,Ye,st,ue,ce,ge,Ke,Mt,Je):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,se,ye,Ye,ue,ce,Ke,Mt,Je.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,se,ye,Ye,Je.width,Je.height,Ke,Je.data):U.texSubImage2D(U.TEXTURE_2D,se,ye,Ye,ue,ce,Ke,Mt,Je);fe.pixelStorei(U.UNPACK_ROW_LENGTH,Dt),fe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,$e),fe.pixelStorei(U.UNPACK_SKIP_PIXELS,xi),fe.pixelStorei(U.UNPACK_SKIP_ROWS,St),fe.pixelStorei(U.UNPACK_SKIP_IMAGES,Pn),se===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&U.generateMipmap(xe),fe.unbindTexture()},this.initRenderTarget=function(S){Ae.get(S).__webglFramebuffer===void 0&&Le.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Le.setTextureCube(S,0):S.isData3DTexture?Le.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Le.setTexture2DArray(S,0):Le.setTexture2D(S,0),fe.unbindTexture()},this.resetState=function(){z=0,Z=0,B=null,fe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}},Gu=class{id="three_wireframe";name="3D Wireframe Cyber-Matrix";container;canvas;renderer;scene;camera;vfxCanvas;vfxCtx;groundGrid;playerMesh;playerCoreMaterial;playerWireMaterial;aimLine;enemyMeshes=new Map;projectileMeshes=new Map;aoeMeshes=new Map;summonMeshes=new Map;pickupMeshes=new Map;terrainMeshes=new Map;tollPortalMesh;returnPortalMesh;boundaryWallsMesh;baseMaterials=new Map;camPitchDeg=58;camDistance=380;currentCamLook=new L(0,0,0);init(e){this.container=e,this.canvas=document.createElement("canvas"),this.canvas.style.position="absolute",this.canvas.style.top="0",this.canvas.style.left="0",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.zIndex="1",e.appendChild(this.canvas),this.vfxCanvas=document.createElement("canvas"),this.vfxCanvas.style.position="absolute",this.vfxCanvas.style.top="0",this.vfxCanvas.style.left="0",this.vfxCanvas.style.width="100%",this.vfxCanvas.style.height="100%",this.vfxCanvas.style.pointerEvents="none",this.vfxCanvas.style.zIndex="2",e.appendChild(this.vfxCanvas),this.vfxCtx=this.vfxCanvas.getContext("2d");const t=Math.min(window.devicePixelRatio||1,2);this.renderer=new Bu({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(t),this.renderer.setSize(e.clientWidth,e.clientHeight),this.renderer.setClearColor(329742,1),this.scene=new Pc;const i=e.clientWidth/e.clientHeight;this.camera=new qt(50,i,10,2e3),this.updateCameraPosition(0,0);const n=new ud(2241348,1.2);this.scene.add(n);const s=new hd(58879,1.5);s.position.set(100,250,150),this.scene.add(s),this.groundGrid=new Ed(1200,40,58879,8755),this.groundGrid.position.y=0,this.scene.add(this.groundGrid),this.setupPlayerMesh(),this.setupTollPortalMesh(),this.setupBoundaryWallsMesh(),this.resize(e.clientWidth,e.clientHeight)}setupPlayerMesh(){this.playerMesh=new vt;const e=new un(12,0);this.playerCoreMaterial=new rt({color:58879,wireframe:!1});const t=new Fe(e,this.playerCoreMaterial);t.position.y=12,this.playerMesh.add(t);const i=new ta(16,0);this.playerWireMaterial=new rt({color:16777215,wireframe:!0});const n=new Fe(i,this.playerWireMaterial);n.position.y=12,this.playerMesh.add(n);const s=new ea(3,14,4);s.rotateX(Math.PI*.5);const r=new rt({color:65484}),a=new Fe(s,r);a.position.set(0,4,18),this.playerMesh.add(a),this.scene.add(this.playerMesh);const o=new ji({color:58879,transparent:!0,opacity:.35}),l=new _t().setFromPoints([new L(0,5,0),new L(0,5,120)]);this.aimLine=new ss(l,o),this.scene.add(this.aimLine)}setupTollPortalMesh(){this.tollPortalMesh=new vt;const e=new fn(32,2.5,8,24),t=new rt({color:58879,wireframe:!0}),i=new Fe(e,t);i.rotation.x=Math.PI*.5,this.tollPortalMesh.add(i);const n=new $s(28,16),s=new rt({color:13141,transparent:!0,opacity:.45,side:2}),r=new Fe(n,s);r.rotation.x=Math.PI*.5,this.tollPortalMesh.add(r),this.scene.add(this.tollPortalMesh),this.returnPortalMesh=new vt;const a=new fn(30,2.2,8,24),o=new rt({color:65484,wireframe:!0}),l=new Fe(a,o);l.rotation.x=Math.PI*.5,this.returnPortalMesh.add(l);const c=new $s(26,16),d=new rt({color:17493,transparent:!0,opacity:.45,side:2}),h=new Fe(c,d);h.rotation.x=Math.PI*.5,this.returnPortalMesh.add(h),this.returnPortalMesh.visible=!1,this.scene.add(this.returnPortalMesh)}setupBoundaryWallsMesh(){this.boundaryWallsMesh=new vt;const e=-600,t=600,i=32,n=65,s=new ji({color:58879,transparent:!0,opacity:.75}),r=[];for(let l=0;l<=i;l+=16)r.push(new L(e,l,e),new L(-65,l,e)),r.push(new L(n,l,e),new L(t,l,e));for(let l=e;l<=-65;l+=60)r.push(new L(l,0,e),new L(l,i,e));for(let l=n;l<=t;l+=60)r.push(new L(l,0,e),new L(l,i,e));for(let l=0;l<=i;l+=16)r.push(new L(e,l,t),new L(-65,l,t)),r.push(new L(n,l,t),new L(t,l,t));for(let l=e;l<=-65;l+=60)r.push(new L(l,0,t),new L(l,i,t));for(let l=n;l<=t;l+=60)r.push(new L(l,0,t),new L(l,i,t));for(let l=0;l<=i;l+=16)r.push(new L(e,l,e),new L(e,l,t));for(let l=e;l<=t;l+=60)r.push(new L(e,0,l),new L(e,i,l));for(let l=0;l<=i;l+=16)r.push(new L(t,l,e),new L(t,l,t));for(let l=e;l<=t;l+=60)r.push(new L(t,0,l),new L(t,i,l));const a=new _t().setFromPoints(r),o=new to(a,s);this.boundaryWallsMesh.add(o),[[e,e],[t,e],[e,t],[t,t]].forEach(([l,c])=>{const d=new $i(8,12,55,6),h=new rt({color:58879,wireframe:!0}),u=new Fe(d,h);u.position.set(l,27.5,c),this.boundaryWallsMesh.add(u)}),this.scene.add(this.boundaryWallsMesh)}updateCameraPosition(e,t,i=0){this.currentCamLook.x+=(e-this.currentCamLook.x)*.12,this.currentCamLook.z+=(t-this.currentCamLook.z)*.12;const n=gc.degToRad(this.camPitchDeg),s=Math.sin(n)*this.camDistance,r=Math.cos(n)*this.camDistance;let a=0,o=0;if(i>0){const l=i*i*14;a=(Math.random()-.5)*l,o=(Math.random()-.5)*l}this.camera.position.set(this.currentCamLook.x+a,s+o,this.currentCamLook.z+r),this.camera.lookAt(this.currentCamLook.x,0,this.currentCamLook.z)}render(e,t){const i=e.player,n=e.currentZone;this.updateCameraPosition(i.x,i.y,e.screenShakeTrauma);const s=parseInt(n.primaryColor.replace("#","0x"));this.groundGrid.material.color.setHex(s),this.boundaryWallsMesh&&this.boundaryWallsMesh.children.length>0&&this.boundaryWallsMesh.children[0].material.color.setHex(s),this.playerMesh.position.set(i.x,0,i.y);const r=Math.atan2(i.facingX,i.facingY);if(this.playerMesh.rotation.y=r,i.hitFlashTimeMs>0)this.playerCoreMaterial.color.setHex(16711731),this.playerWireMaterial.color.setHex(16777215),this.playerMesh.visible=!0;else if(i.iFrameTimeMs>0){const l=Math.floor(i.iFrameTimeMs/60)%2===0;this.playerMesh.visible=l,this.playerCoreMaterial.color.setHex(65535)}else this.playerMesh.visible=!0,this.playerCoreMaterial.color.setHex(s),this.playerWireMaterial.color.setHex(16777215);const a=200,o=this.aimLine.geometry.attributes.position;o.setXYZ(0,i.x,4,i.y),o.setXYZ(1,i.x+i.facingX*a,4,i.y+i.facingY*a),o.needsUpdate=!0,this.syncTerrain(e.terrain,s),this.syncTollPortal(e),this.syncEnemies(e.enemies),this.syncProjectiles(e.projectiles),this.syncAoEZones(e.aoeZones),this.syncSummons(e.summons),this.syncPickups(e.pickups),this.renderer.render(this.scene,this.camera),this.renderAsciiBursts(e.deathParticles)}syncTerrain(e,t){e.forEach(i=>{let n=this.terrainMeshes.get(i.id);if(!n){if(n=new vt,i.isAABB){const s=new Ri(i.width,36,i.height),r=new rt({color:461844}),a=new Fe(s,r);a.position.y=18,n.add(a);const o=new rt({color:t,wireframe:!0}),l=new Fe(s,o);l.position.y=18,n.add(l)}else{const s=new $i(i.radius,i.radius,28,8),r=new rt({color:65484,wireframe:!0}),a=new Fe(s,r);a.position.y=14,n.add(a)}n.position.set(i.x,0,i.y),this.scene.add(n),this.terrainMeshes.set(i.id,n)}})}syncTollPortal(e){const t=e.tollBridge;this.tollPortalMesh.position.set(t.x,0,t.y),this.tollPortalMesh.rotation.y+=.015;const i=this.tollPortalMesh.children[0].material;t.unlocked?(i.color.setHex(65345),this.tollPortalMesh.scale.set(1.15,1.15,1.15)):(i.color.setHex(5592422),this.tollPortalMesh.scale.set(1,1,1)),e.returnBridge?(this.returnPortalMesh.visible=!0,this.returnPortalMesh.position.set(e.returnBridge.x,0,e.returnBridge.y),this.returnPortalMesh.rotation.y-=.015,this.returnPortalMesh.children[0].material.color.setHex(58879),this.returnPortalMesh.scale.set(1.05,1.05,1.05)):this.returnPortalMesh.visible=!1}syncEnemies(e){const t=new Set;e.forEach(i=>{if(i.dead)return;t.add(i.id);let n=this.enemyMeshes.get(i.id);if(!n){n=new vt;let r,a=58879;i.faction==="ice"?(r=i.archetype==="tank"?new Ri(28,28,28):i.archetype==="ranged"?new $i(10,14,22,6):new Ri(16,16,16),a=58879):i.faction==="daemons"?(r=new na(i.radius*1.2,0),a=65345):i.faction==="viruses"?(r=new un(i.radius*1.1,0),a=16711765):i.faction==="legacy"?(r=new Hc(i.radius*1.2,0),a=16755200):(r=new ta(i.radius*1.2,0),a=16777215);const o=new rt({color:a,wireframe:!0}),l=new Fe(r,o);l.position.y=i.radius,n.add(l);const c=new rt({color:659482}),d=new Fe(r,c);d.position.y=i.radius,d.scale.set(.85,.85,.85),n.add(d),this.scene.add(n),this.enemyMeshes.set(i.id,n)}n.position.set(i.x,0,i.y),n.rotation.y+=.03;const s=n.children[0].material;if(i.hitFlashMs>0)s.color.setHex(16777215);else if(i.isSpoofed)s.color.setHex(16711935);else{const r=i.faction==="ice"?58879:i.faction==="daemons"?65345:i.faction==="viruses"?16711765:i.faction==="legacy"?16755200:16777215;s.color.setHex(r)}}),this.enemyMeshes.forEach((i,n)=>{t.has(n)||(this.scene.remove(i),this.enemyMeshes.delete(n))})}syncProjectiles(e){const t=new Set;e.forEach(i=>{t.add(i.id);let n=this.projectileMeshes.get(i.id);if(!n){const s=parseInt(i.color.replace("#","0x"))||58879,r=new rt({color:s,wireframe:!0}),a=new rt({color:s});if(i.abilityId==="phantom_rounds"){const o=new vt,l=new $i(i.radius*.4,i.radius*.4,i.radius*3.5,6),c=new Fe(l,a);c.rotation.x=Math.PI*.5,o.add(c),n=o}else if(i.abilityId==="hex_packet"){const o=new un(i.radius*1.3,0);n=new Fe(o,r)}else if(i.abilityId==="chain_arc"){const o=new na(i.radius*1.4,0);n=new Fe(o,r)}else if(i.abilityId==="neural_spike"){const o=new vt,l=new ea(i.radius,i.radius*3,6),c=new Fe(l,a);c.rotation.x=Math.PI*.5,o.add(c),n=o}else if(i.abilityId==="seeker_drone"){const o=new vt,l=new fn(i.radius*1.2,i.radius*.35,6,12),c=new Fe(l,r),d=new ia(i.radius*.6,6,6),h=new Fe(d,a);o.add(c),o.add(h),n=o}else if(i.abilityId==="memory_leak"){const o=new Ri(i.radius*1.6,i.radius*1.6,i.radius*1.6);n=new Fe(o,r)}else if(i.abilityId==="hex_singularity"){const o=new vt,l=new fn(i.radius*1.5,i.radius*.3,6,16),c=new fn(i.radius*.9,i.radius*.25,6,16),d=new Fe(l,r),h=new Fe(c,a);h.rotation.x=Math.PI*.5,o.add(d),o.add(h),n=o}else{const o=new ia(i.radius,8,8);n=new Fe(o,a)}this.scene.add(n),this.projectileMeshes.set(i.id,n)}n.position.set(i.x,8,i.y),(i.vx!==0||i.vy!==0)&&(n.rotation.y=Math.atan2(i.vx,i.vy)),n.rotation.z+=.05}),this.projectileMeshes.forEach((i,n)=>{t.has(n)||(this.scene.remove(i),this.projectileMeshes.delete(n))})}syncAoEZones(e){const t=new Set;e.forEach(i=>{t.add(i.id);let n=this.aoeMeshes.get(i.id);if(!n){const s=parseInt(i.color.replace("#","0x"))||58879;if(i.shape==="tether_gate"&&i.x2!==void 0&&i.y2!==void 0){const r=new vt,a=new _t().setFromPoints([new L(0,3,0),new L(i.x2-i.x,3,i.y2-i.y)]),o=new ji({color:65535,linewidth:2}),l=new ss(a,o);r.add(l);const c=new $i(2,3,8,6),d=new rt({color:65535,wireframe:!0}),h=new Fe(c,d);h.position.set(0,4,0);const u=new Fe(c,d);u.position.set(i.x2-i.x,4,i.y2-i.y),r.add(h),r.add(u),n=r}else{const r=new vt,a=new zc(i.radius*.95,i.radius,32),o=new rt({color:s,side:2,transparent:!0,opacity:.8}),l=new Fe(a,o);l.rotation.x=Math.PI*.5,r.add(l);const c=new $s(i.radius*.95,24),d=new rt({color:s,side:2,transparent:!0,opacity:.18}),h=new Fe(c,d);h.rotation.x=Math.PI*.5,r.add(h);const u=new _t().setFromPoints([new L(-i.radius*.9,.5,0),new L(i.radius*.9,.5,0)]),m=new ji({color:s,transparent:!0,opacity:.6}),v=new ss(u,m);r.add(v),n=r}this.scene.add(n),this.aoeMeshes.set(i.id,n)}n.position.set(i.x,1,i.y),n.children.length>=3&&(n.children[2].rotation.y+=.03)}),this.aoeMeshes.forEach((i,n)=>{t.has(n)||(this.scene.remove(i),this.aoeMeshes.delete(n))})}syncSummons(e){const t=new Set;e.forEach(i=>{t.add(i.id);let n=this.summonMeshes.get(i.id);if(!n){n=new vt;const s=new un(i.radius,0),r=new rt({color:65345,wireframe:!0}),a=new Fe(s,r);a.position.y=i.radius,n.add(a),this.scene.add(n),this.summonMeshes.set(i.id,n)}n.position.set(i.x,0,i.y),n.rotation.y+=.05}),this.summonMeshes.forEach((i,n)=>{t.has(n)||(this.scene.remove(i),this.summonMeshes.delete(n))})}syncPickups(e){const t=new Set;e.forEach(i=>{t.add(i.id);let n=this.pickupMeshes.get(i.id);if(!n){const s=new un(i.radius,0),r=parseInt(i.color.replace("#","0x"))||58879,a=new rt({color:r,wireframe:!0});n=new Fe(s,a),this.scene.add(n),this.pickupMeshes.set(i.id,n)}n.position.set(i.x,4+Math.sin(Date.now()*.006+i.x)*2,i.y),n.rotation.y+=.04}),this.pickupMeshes.forEach((i,n)=>{t.has(n)||(this.scene.remove(i),this.pickupMeshes.delete(n))})}renderAsciiBursts(e){const t=this.vfxCtx,i=this.vfxCanvas.width,n=this.vfxCanvas.height;if(t.clearRect(0,0,i,n),e.length===0)return;const s=new L;t.textAlign="center",t.textBaseline="middle",t.font="14px monospace";for(let r=0;r<e.length;r++){const a=e[r];s.set(a.x,10,a.y),s.project(this.camera);const o=(s.x*.5+.5)*i,l=(-(s.y*.5)+.5)*n;if(o>=-50&&o<=i+50&&l>=-50&&l<=n+50){const c=Math.max(0,a.lifeMs/a.maxLifeMs);t.save(),t.translate(o,l),t.rotate(a.angle),t.globalAlpha=c,t.fillStyle=a.color,t.font=`bold ${a.size}px monospace`,t.fillText(a.char,0,0),t.restore()}}}resize(e,t){!this.renderer||!this.camera||(this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.vfxCanvas.width=e,this.vfxCanvas.height=t)}destroy(){this.enemyMeshes.forEach(e=>this.scene.remove(e)),this.projectileMeshes.forEach(e=>this.scene.remove(e)),this.aoeMeshes.forEach(e=>this.scene.remove(e)),this.summonMeshes.forEach(e=>this.scene.remove(e)),this.pickupMeshes.forEach(e=>this.scene.remove(e)),this.terrainMeshes.forEach(e=>this.scene.remove(e)),this.enemyMeshes.clear(),this.projectileMeshes.clear(),this.aoeMeshes.clear(),this.summonMeshes.clear(),this.pickupMeshes.clear(),this.terrainMeshes.clear(),this.tollPortalMesh&&this.scene.remove(this.tollPortalMesh),this.returnPortalMesh&&this.scene.remove(this.returnPortalMesh),this.boundaryWallsMesh&&this.scene.remove(this.boundaryWallsMesh),this.renderer&&this.renderer.dispose(),this.canvas&&this.canvas.parentElement&&this.canvas.parentElement.removeChild(this.canvas),this.vfxCanvas&&this.vfxCanvas.parentElement&&this.vfxCanvas.parentElement.removeChild(this.vfxCanvas)}getCanvas(){return this.canvas}},Hu=class{id="ascii_2d";name="2D Overhead ASCII Terminal";container;canvas;ctx;cols=80;rows=45;charWidth=14;charHeight=18;init(e){this.container=e,this.canvas=document.createElement("canvas"),this.canvas.style.position="absolute",this.canvas.style.top="0",this.canvas.style.left="0",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.backgroundColor="#050a0e",this.canvas.style.zIndex="1",e.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize(e.clientWidth,e.clientHeight)}render(e,t){const i=this.ctx,n=this.canvas.width,s=this.canvas.height;i.fillStyle="#050a0e",i.fillRect(0,0,n,s);const r=e.player,a=n*.5,o=s*.5,l=1;i.font="bold 15px monospace",i.textAlign="center",i.textBaseline="middle";const c=e.currentZone.bounds;i.fillStyle="#002533";const d=40,h=(a-r.x)%d,u=(o-r.y)%d;for(let _=h;_<n;_+=d)for(let w=u;w<s;w+=d){const A=r.x+(_-a)/l,g=r.y+(w-o)/l;A>=c.minX&&A<=c.maxX&&g>=c.minY&&g<=c.maxY&&i.fillText(".",_,w)}const m=a+(c.minX-r.x)*l,v=a+(c.maxX-r.x)*l,M=o+(c.minY-r.y)*l,p=o+(c.maxY-r.y)*l;i.save(),i.strokeStyle=e.currentZone.primaryColor||"#00e5ff",i.lineWidth=2,i.setLineDash([8,4]),i.strokeRect(m,M,v-m,p-M),i.font="bold 11px monospace",i.fillStyle=e.currentZone.primaryColor||"#00e5ff",i.fillText(`[PERIMETER FIREWALL // ${e.currentZone.name.toUpperCase()}]`,(m+v)*.5,Math.max(16,M-10)),i.fillText("◄ BARRIER",m+45,(M+p)*.5),i.fillText("BARRIER ►",v-45,(M+p)*.5),i.restore(),e.terrain.forEach(_=>{const w=a+(_.x-r.x)*l,A=o+(_.y-r.y)*l;i.fillStyle=_.interactable?"#00ffcc":"#007799",i.fillText(_.interactable?"[$]":"[#]",w,A)});const f=a+(e.tollBridge.x-r.x)*l,y=o+(e.tollBridge.y-r.y)*l;i.fillStyle=e.tollBridge.unlocked?"#00ff41":"#666677";const E=e.tollBridge.unlocked?"(( ▲ FORWARD GATE [UNLOCKED] ▲ ))":`(( LOCKED GATE [${e.zoneKillCount}/${e.currentZone.killMilestone} KILLS] ))`;if(i.fillText(E,f,y),e.returnBridge){const _=a+(e.returnBridge.x-r.x)*l,w=o+(e.returnBridge.y-r.y)*l;i.fillStyle="#00e5ff",i.fillText("(( ▼ RETURN GATE [TO PREV ZONE] ▼ ))",_,w)}e.aoeZones.forEach(_=>{if(_.shape==="tether_gate"&&_.x2!==void 0&&_.y2!==void 0){const w=a+(_.x-r.x)*l,A=o+(_.y-r.y)*l,g=a+(_.x2-r.x)*l,b=o+(_.y2-r.y)*l;i.save(),i.strokeStyle=_.color,i.lineWidth=2,i.setLineDash([6,3]),i.beginPath(),i.moveTo(w,A),i.lineTo(g,b),i.stroke(),i.fillStyle="#ffffff",i.font="bold 11px monospace";const R=(w+g)*.5,O=(A+b)*.5;i.fillText("⚡ZAP⚡",R,O),i.fillStyle=_.color,i.fillText("[⚡]",w,A),i.fillText("[⚡]",g,b),i.restore()}else{const w=a+(_.x-r.x)*l,A=o+(_.y-r.y)*l,g=Math.max(12,_.radius*l);i.save(),i.beginPath(),i.arc(w,A,g,0,Math.PI*2),i.fillStyle=_.color.length===7?`${_.color}22`:"rgba(0, 229, 255, 0.15)",i.fill(),i.strokeStyle=_.color,i.lineWidth=1.5,i.setLineDash([4,4]),i.stroke();const b=8;i.fillStyle=_.color,i.font="bold 9px monospace";for(let O=0;O<b;O++){const I=O/b*Math.PI*2,k=w+Math.cos(I)*g,K=A+Math.sin(I)*g;i.fillText(_.abilityId==="sigil_broadcast"?"§":"·",k,K)}i.font="bold 11px monospace";let R="(*)";_.abilityId==="sigil_broadcast"?R="§ SIGIL §":_.abilityId==="shock_pulse"?R="~⚡~":_.abilityId==="emp_burst"?R="[EMP]":_.abilityId==="null_field"?R="[NULL]":_.abilityId==="data_siphon"?R="[SIPHON]":_.abilityId==="payload_exploit"?R="*BOOM*":_.abilityId==="hex_singularity_pulse"?R="[◉ SINGULARITY]":_.abilityId==="storm_cascade_pulse"&&(R="⚡STORM⚡"),i.fillText(R,w,A),i.restore()}}),e.pickups.forEach(_=>{const w=a+(_.x-r.x)*l,A=o+(_.y-r.y)*l;i.fillStyle=_.color,i.fillText(_.type==="xp"?"*":"$",w,A)}),e.enemies.forEach(_=>{if(_.dead)return;const w=a+(_.x-r.x)*l,A=o+(_.y-r.y)*l;i.fillStyle=_.isSpoofed?"#ff00ff":_.faction==="ice"?"#00e5ff":_.faction==="daemons"?"#00ff41":"#ff0055";const g=_.archetype==="boss"?"B":_.archetype==="tank"?"T":_.archetype==="ranged"?"R":"D";i.fillText(g,w,A)}),e.projectiles.forEach(_=>{const w=a+(_.x-r.x)*l,A=o+(_.y-r.y)*l;i.save(),i.fillStyle=_.color;let g="•",b="bold 12px monospace";if(_.sourceFaction!=="player")g="!",i.fillStyle="#ff0055";else switch(_.abilityId){case"hex_packet":g="♦",b="bold 13px monospace";break;case"phantom_rounds":g="═━►",b="bold 11px monospace";break;case"chain_arc":g="⚡",b="bold 13px monospace";break;case"neural_spike":g="▲",b="bold 12px monospace";break;case"seeker_drone":g="⌘",b="bold 13px monospace";break;case"memory_leak":g="▓",b="bold 12px monospace";break;case"hex_singularity":g="◉",b="bold 14px monospace";break;case"plasma_scythe_matrix":g="﴾",b="bold 14px monospace";break;case"storm_cascade_core":g="⚡⚡",b="bold 12px monospace";break;default:g="*"}i.font=b,i.fillText(g,w,A),i.restore()}),i.fillStyle=r.iFrameTimeMs>0&&Math.floor(r.iFrameTimeMs/60)%2===0?"#ffffff":"#00ffcc",i.fillText("@",a,o),e.deathParticles.forEach(_=>{const w=a+(_.x-r.x)*l,A=o+(_.y-r.y)*l;i.fillStyle=_.color,i.fillText(_.char,w,A)})}resize(e,t){this.canvas&&(this.canvas.width=e,this.canvas.height=t)}destroy(){this.canvas&&this.canvas.parentElement&&this.canvas.parentElement.removeChild(this.canvas)}getCanvas(){return this.canvas}},zu=class{id="ascii_3d";name="3D Perspective ASCII Matrix";container;canvas;ctx;fov=350;pitch=.85;camHeight=240;init(e){this.container=e,this.canvas=document.createElement("canvas"),this.canvas.style.position="absolute",this.canvas.style.top="0",this.canvas.style.left="0",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.backgroundColor="#03060a",this.canvas.style.zIndex="1",e.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize(e.clientWidth,e.clientHeight)}project(e,t,i,n,s,r,a){const o=e-n,l=t-s,c=Math.cos(this.pitch),d=Math.sin(this.pitch),h=i*c-(l+220)*d,u=i*d+(l+220)*c+this.camHeight;if(u<=10)return{sx:0,sy:0,scale:0,visible:!1};const m=this.fov/u;return{sx:r*.5+o*m,sy:a*.5-h*m,scale:m,visible:!0}}render(e,t){const i=this.ctx,n=this.canvas.width,s=this.canvas.height;i.fillStyle="#03060a",i.fillRect(0,0,n,s);const r=e.player;i.font="bold 14px monospace",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#002533";const a=e.currentZone.bounds;for(let c=a.minX;c<=a.maxX;c+=60)for(let d=a.minY;d<=a.maxY;d+=60){const h=this.project(c,d,0,r.x,r.y,n,s);h.visible&&h.sx>=0&&h.sx<=n&&h.sy>=0&&h.sy<=s&&i.fillText("+",h.sx,h.sy)}i.fillStyle=e.currentZone.primaryColor||"#00e5ff",[{x:a.minX,y:a.minY},{x:a.maxX,y:a.minY},{x:a.maxX,y:a.maxY},{x:a.minX,y:a.maxY}].forEach(c=>{const d=this.project(c.x,c.y,25,r.x,r.y,n,s);d.visible&&(i.font=`bold ${Math.max(10,Math.round(14*d.scale))}px monospace`,i.fillText("[PYLON:WALL]",d.sx,d.sy))}),e.terrain.forEach(c=>{const d=this.project(c.x,c.y,16,r.x,r.y,n,s);d.visible&&(i.fillStyle=c.interactable?"#00ffcc":"#0099bb",i.font=`bold ${Math.max(10,Math.round(16*d.scale))}px monospace`,i.fillText(c.interactable?"<NODE>":"[RACK]",d.sx,d.sy))});const o=this.project(e.tollBridge.x,e.tollBridge.y,20,r.x,r.y,n,s);if(o.visible){i.fillStyle=e.tollBridge.unlocked?"#00ff41":"#666677",i.font=`bold ${Math.max(11,Math.round(18*o.scale))}px monospace`;const c=e.tollBridge.unlocked?"<▲ NORTH GATE: READY ▲>":`<LOCKED GATE [${e.zoneKillCount}/${e.currentZone.killMilestone}]>`;i.fillText(c,o.sx,o.sy)}if(e.returnBridge){const c=this.project(e.returnBridge.x,e.returnBridge.y,20,r.x,r.y,n,s);c.visible&&(i.fillStyle="#00e5ff",i.font=`bold ${Math.max(11,Math.round(18*c.scale))}px monospace`,i.fillText("<▼ SOUTH GATE: RETURN ▼>",c.sx,c.sy))}e.aoeZones.forEach(c=>{if(c.shape==="tether_gate"&&c.x2!==void 0&&c.y2!==void 0){const d=this.project(c.x,c.y,4,r.x,r.y,n,s),h=this.project(c.x2,c.y2,4,r.x,r.y,n,s);(d.visible||h.visible)&&(i.save(),i.strokeStyle=c.color,i.lineWidth=2,i.setLineDash([6,3]),i.beginPath(),i.moveTo(d.sx,d.sy),i.lineTo(h.sx,h.sy),i.stroke(),i.fillStyle="#ffffff",i.font="bold 10px monospace",i.fillText("⚡ZAP⚡",(d.sx+h.sx)*.5,(d.sy+h.sy)*.5),i.fillStyle=c.color,i.fillText("[⚡]",d.sx,d.sy),i.fillText("[⚡]",h.sx,h.sy),i.restore())}else{const h=[];let u=!1;for(let m=0;m<12;m++){const v=m/12*Math.PI*2,M=c.x+Math.cos(v)*c.radius,p=c.y+Math.sin(v)*c.radius,f=this.project(M,p,1,r.x,r.y,n,s);f.visible&&(u=!0),h.push(f)}if(u&&h.length>2){i.save(),i.strokeStyle=c.color,i.lineWidth=1.5,i.setLineDash([5,3]),i.beginPath(),i.moveTo(h[0].sx,h[0].sy);for(let v=1;v<h.length;v++)i.lineTo(h[v].sx,h[v].sy);i.closePath(),i.fillStyle=c.color.length===7?`${c.color}18`:"rgba(0, 229, 255, 0.12)",i.fill(),i.stroke();const m=this.project(c.x,c.y,2,r.x,r.y,n,s);if(m.visible){i.fillStyle=c.color,i.font=`bold ${Math.max(9,Math.round(11*m.scale))}px monospace`;const v=c.abilityId==="sigil_broadcast"?"<SIGIL>":c.abilityId==="shock_pulse"?"<PULSE>":c.abilityId==="emp_burst"?"<EMP>":c.abilityId==="null_field"?"<NULL>":c.abilityId==="payload_exploit"?"*BOOM*":"<AOE>";i.fillText(v,m.sx,m.sy)}i.restore()}}}),e.enemies.forEach(c=>{if(c.dead)return;const d=this.project(c.x,c.y,c.radius,r.x,r.y,n,s);d.visible&&(i.fillStyle=c.isSpoofed?"#ff00ff":c.faction==="ice"?"#00e5ff":c.faction==="daemons"?"#00ff41":"#ff0055",i.font=`bold ${Math.max(10,Math.round(18*d.scale))}px monospace`,i.fillText(c.archetype==="boss"?"[BOSS]":"<ICE>",d.sx,d.sy))}),e.projectiles.forEach(c=>{const d=this.project(c.x,c.y,8,r.x,r.y,n,s);if(d.visible){i.fillStyle=c.color;let h="*";if(c.sourceFaction!=="player")h="!";else switch(c.abilityId){case"hex_packet":h="♦";break;case"phantom_rounds":h="━►";break;case"chain_arc":h="⚡";break;case"neural_spike":h="▲";break;case"seeker_drone":h="⌘";break;case"memory_leak":h="▓";break;case"hex_singularity":h="◉";break;case"plasma_scythe_matrix":h="﴾";break;case"storm_cascade_core":h="⚡⚡";break;default:h="*"}i.font=`bold ${Math.max(10,Math.round(14*d.scale))}px monospace`,i.fillText(h,d.sx,d.sy)}});const l=this.project(r.x,r.y,14,r.x,r.y,n,s);l.visible&&(i.fillStyle=r.iFrameTimeMs>0&&Math.floor(r.iFrameTimeMs/60)%2===0?"#ffffff":"#00ffcc",i.font="bold 22px monospace",i.fillText("<@>",l.sx,l.sy)),e.deathParticles.forEach(c=>{const d=this.project(c.x,c.y,10,r.x,r.y,n,s);d.visible&&(i.fillStyle=c.color,i.font=`bold ${c.size}px monospace`,i.fillText(c.char,d.sx,d.sy))})}resize(e,t){this.canvas&&(this.canvas.width=e,this.canvas.height=t)}destroy(){this.canvas&&this.canvas.parentElement&&this.canvas.parentElement.removeChild(this.canvas)}getCanvas(){return this.canvas}},Vu=class{ctx=null;isMuted=!1;masterGain=null;ambientOsc=null;ambientFilter=null;ambientGain=null;ambientTimer=null;constructor(){}init(){if(!this.ctx)try{const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(.22,this.ctx.currentTime),this.masterGain.connect(this.ctx.destination),this.startAmbientDrone()}catch(e){console.warn("Web Audio API not supported or blocked",e)}}toggleMute(){return this.isMuted=!this.isMuted,this.masterGain&&this.ctx&&this.masterGain.gain.setValueAtTime(this.isMuted?0:.22,this.ctx.currentTime),this.isMuted}playHexShot(){if(!(!this.ctx||this.isMuted))try{const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(750,e),t.frequency.exponentialRampToValueAtTime(180,e+.08),i.gain.setValueAtTime(.18,e),i.gain.linearRampToValueAtTime(.01,e+.08),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.09)}catch{}}playLaserCleave(){if(!(!this.ctx||this.isMuted))try{const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(880,e+.09),i.gain.setValueAtTime(.2,e),i.gain.linearRampToValueAtTime(.01,e+.09),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.1)}catch{}}playHitCrunch(){if(!(!this.ctx||this.isMuted))try{const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(140,e),t.frequency.exponentialRampToValueAtTime(45,e+.12),i.gain.setValueAtTime(.3,e),i.gain.linearRampToValueAtTime(.01,e+.12),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.13)}catch{}}playEnemyDeathGlitch(){if(!(!this.ctx||this.isMuted))try{const e=this.ctx.currentTime,t=this.ctx.sampleRate*.07,i=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=i.getChannelData(0);for(let o=0;o<t;o++)n[o]=(Math.random()*2-1)*.4;const s=this.ctx.createBufferSource();s.buffer=i;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1800,e),r.Q.setValueAtTime(3,e);const a=this.ctx.createGain();a.gain.setValueAtTime(.25,e),a.gain.linearRampToValueAtTime(.01,e+.07),s.connect(r),r.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+.07)}catch{}}playLevelUpArp(){if(!(!this.ctx||this.isMuted))try{const e=[440,554.37,659.25,880,1108.73],t=this.ctx.currentTime;e.forEach((i,n)=>{const s=t+n*.06,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(i,s),a.gain.setValueAtTime(.25,s),a.gain.exponentialRampToValueAtTime(.01,s+.18),r.connect(a),a.connect(this.masterGain),r.start(s),r.stop(s+.2)})}catch{}}playTollTraverse(){if(!(!this.ctx||this.isMuted))try{const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(1400,e+.5),t.frequency.exponentialRampToValueAtTime(220,e+.9),i.gain.setValueAtTime(.35,e),i.gain.linearRampToValueAtTime(.01,e+.9),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.95)}catch{}}playRevivalPulse(){if(!(!this.ctx||this.isMuted))try{const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(140,e),t.frequency.exponentialRampToValueAtTime(880,e+.35),t.frequency.exponentialRampToValueAtTime(1760,e+.7),i.gain.setValueAtTime(.5,e),i.gain.exponentialRampToValueAtTime(.01,e+.85),t.connect(i),i.connect(this.masterGain),t.start(e),t.stop(e+.9)}catch{}}startAmbientDrone(){if(this.ctx)try{const e=this.ctx.currentTime;this.ambientOsc=this.ctx.createOscillator(),this.ambientOsc.type="sawtooth",this.ambientOsc.frequency.setValueAtTime(55,e),this.ambientFilter=this.ctx.createBiquadFilter(),this.ambientFilter.type="lowpass",this.ambientFilter.frequency.setValueAtTime(160,e),this.ambientGain=this.ctx.createGain(),this.ambientGain.gain.setValueAtTime(.12,e),this.ambientOsc.connect(this.ambientFilter),this.ambientFilter.connect(this.ambientGain),this.ambientGain.connect(this.masterGain),this.ambientOsc.start();let t=0;this.ambientTimer=setInterval(()=>{if(!this.ctx||this.isMuted)return;const i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t%2===0?110:82.4,i),s.gain.setValueAtTime(.06,i),s.gain.exponentialRampToValueAtTime(.001,i+.4),n.connect(s),s.connect(this.masterGain),n.start(i),n.stop(i+.45),t++},1e3)}catch{}}destroy(){if(this.ambientTimer&&clearInterval(this.ambientTimer),this.ambientOsc)try{this.ambientOsc.stop()}catch{}if(this.ctx)try{this.ctx.close()}catch{}}},Wu=class{moveVector={x:0,y:0};cursorWorldPos={x:0,y:0};isCursorAim=!1;keysDown=new Set;touchOrigin=null;currentTouchId=null;thumbstickBase;thumbstickKnob;deadzonePx=10;maxRadiusPx=52;konamiSequence=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];konamiIndex=0;onKonamiSuccess;onCardSelectKey;onTogglePause;constructor(){this.createVirtualThumbstickUI(),this.bindKeyboardEvents(),this.bindTouchEvents(),this.bindPointerEvents()}createVirtualThumbstickUI(){this.thumbstickBase=document.createElement("div"),this.thumbstickBase.className="cyber-thumbstick-base",this.thumbstickBase.style.display="none",this.thumbstickKnob=document.createElement("div"),this.thumbstickKnob.className="cyber-thumbstick-knob",this.thumbstickBase.appendChild(this.thumbstickKnob),document.body.appendChild(this.thumbstickBase)}bindKeyboardEvents(){window.addEventListener("keydown",e=>{if(this.keysDown.add(e.key.toLowerCase()),this.keysDown.add(e.code),e.key===this.konamiSequence[this.konamiIndex]?(this.konamiIndex++,this.konamiIndex===this.konamiSequence.length&&(this.konamiIndex=0,this.onKonamiSuccess&&this.onKonamiSuccess())):this.konamiIndex=0,e.key==="Tab"&&(e.preventDefault(),this.toggleAimMode()),(e.key==="1"||e.key==="2"||e.key==="3"||e.key==="4")&&!e.repeat){const t=parseInt(e.key)-1;this.onCardSelectKey&&this.onCardSelectKey(t)}e.key==="Escape"&&(e.repeat||this.onTogglePause&&this.onTogglePause()),this.updateKeyboardVector()}),window.addEventListener("keyup",e=>{this.keysDown.delete(e.key.toLowerCase()),this.keysDown.delete(e.code),this.updateKeyboardVector()})}updateKeyboardVector(){if(this.touchOrigin!==null)return;let e=0,t=0;(this.keysDown.has("w")||this.keysDown.has("arrowup"))&&(t-=1),(this.keysDown.has("s")||this.keysDown.has("arrowdown"))&&(t+=1),(this.keysDown.has("a")||this.keysDown.has("arrowleft"))&&(e-=1),(this.keysDown.has("d")||this.keysDown.has("arrowright"))&&(e+=1);const i=Math.hypot(e,t);i>0?(this.moveVector.x=e/i,this.moveVector.y=t/i):(this.moveVector.x=0,this.moveVector.y=0)}bindTouchEvents(){window.addEventListener("touchstart",t=>{if(this.touchOrigin===null)for(let i=0;i<t.changedTouches.length;i++){const n=t.changedTouches[i];if(n.clientY>=window.innerHeight*.3){this.currentTouchId=n.identifier,this.touchOrigin={x:n.clientX,y:n.clientY},this.thumbstickBase.style.left=`${n.clientX-45}px`,this.thumbstickBase.style.top=`${n.clientY-45}px`,this.thumbstickBase.style.display="block",this.thumbstickKnob.style.transform="translate(0px, 0px)";break}}},{passive:!1}),window.addEventListener("touchmove",t=>{if(this.touchOrigin!==null)for(let i=0;i<t.changedTouches.length;i++){const n=t.changedTouches[i];if(n.identifier===this.currentTouchId){const s=n.clientX-this.touchOrigin.x,r=n.clientY-this.touchOrigin.y,a=Math.hypot(s,r);if(a<this.deadzonePx)this.moveVector.x=0,this.moveVector.y=0,this.thumbstickKnob.style.transform="translate(0px, 0px)";else{const o=Math.min(a,this.maxRadiusPx),l=s/a,c=r/a,d=(o-this.deadzonePx)/(this.maxRadiusPx-this.deadzonePx);this.moveVector.x=l*d,this.moveVector.y=c*d,this.thumbstickKnob.style.transform=`translate(${l*o}px, ${c*o}px)`}break}}},{passive:!1});const e=t=>{for(let i=0;i<t.changedTouches.length;i++)if(t.changedTouches[i].identifier===this.currentTouchId){this.touchOrigin=null,this.currentTouchId=null,this.moveVector.x=0,this.moveVector.y=0,this.thumbstickBase.style.display="none",this.updateKeyboardVector();break}};window.addEventListener("touchend",e),window.addEventListener("touchcancel",e)}bindPointerEvents(){window.addEventListener("pointermove",e=>{const t=window.innerWidth*.5,i=window.innerHeight*.5,n=e.clientX-t,s=e.clientY-i;this.cursorWorldPos.x=n*.8,this.cursorWorldPos.y=s*.8})}toggleAimMode(){return this.isCursorAim=!this.isCursorAim,this.isCursorAim}},Xu={processHp:{title:"PROCESS INTEGRITY",category:"HARDWARE / VITALITY",description:"Allocates reinforced memory partitions against corruption. Increases maximum HP by +10 per rank.",formatDelta:e=>({current:`+${e*10} Max HP`,next:`+${(e+1)*10} Max HP`})},processSpeed:{title:"BUS CLOCK SPEED",category:"HARDWARE / MOBILITY",description:"Overclocks internal memory buses, accelerating movement and repositioning speed by +3% per rank.",formatDelta:e=>({current:`+${e*3}% Movement Speed`,next:`+${(e+1)*3}% Movement Speed`})},processDamage:{title:"ALU THROUGHPUT",category:"PROCESSING / COMBAT",description:"Expands execution pipelines across Arithmetic Logic Units. Amplifies all subroutine damage by +4% per rank.",formatDelta:e=>({current:`+${e*4}% Damage`,next:`+${(e+1)*4}% Damage`})},pickupRadius:{title:"PACKET VACUUM SIPHON",category:"I/O BUFFER / ACQUISITION",description:"Broadens the electromagnetic vacuum siphon to pull data shards and cache packets from +6px further away per rank.",formatDelta:e=>({current:`+${e*6}px Siphon Radius`,next:`+${(e+1)*6}px Siphon Radius`})},affinityDepth:{title:"TELEMETRY COMPILATION",category:"DATA HARVEST / RESONANCE",description:"Optimizes incoming packet compilation to extract deeper telemetry. Increases XP gained from shards by +5% per rank.",formatDelta:e=>({current:`+${e*5}% Telemetry Yield`,next:`+${(e+1)*5}% Telemetry Yield`})},corruptionResistance:{title:"KERNEL ARMOR PLATING",category:"SECURITY / RESISTANCE",description:"Hardens kernel boundaries against adversarial execution. Reduces incoming damage by 3% and adds +1 flat armor per rank.",formatDelta:e=>({current:`-${e*3}% Dmg Taken (+${e} Armor)`,next:`-${(e+1)*3}% Dmg Taken (+${e+1} Armor)`})},poolExpansion:{title:"INSTRUCTION HOTSWAP CACHE",category:"REGISTER ALLOCATION",description:"Allocates auxiliary memory registers. Grants +1 emergency subroutine hotswap buffer per rank.",formatDelta:e=>({current:`+${e} Emergency Hotswap(s)`,next:`+${e+1} Emergency Hotswap(s)`})},factionIntel:{title:"DAEMON EXPLOIT SIGNATURES",category:"ICE INFILTRATION",description:"Pre-compiles vulnerability signatures for hostile ICE and bosses. Grants +4% bonus critical exploit damage per rank.",formatDelta:e=>({current:`+${e*4}% Exploit Damage`,next:`+${(e+1)*4}% Exploit Damage`})},codexResonance:{title:"QUANTUM SYNERGY SYNTHESIS",category:"QUANTUM LOGIC",description:"Attunes subroutines to fusion resonances. Reduces cooldowns by 2% per rank and unlocks a 4th upgrade choice card at Rank 3+.",formatDelta:e=>({current:`-${e*2}% Cooldowns${e>=3?" [+1 Card Slot]":""}`,next:`-${(e+1)*2}% Cooldowns${e+1>=3?" [+1 Card Slot]":""}`})},omniTrajectory:{title:"OMNI-TRAJECTORY DUPLICATOR",category:"KERNEL SYNTHESIS / AMOUNT",description:"Permanently forks the instruction pipeline across the entire simulation. Adds +1 projectile trajectory across ALL subroutines and orbiting threads!",formatDelta:e=>({current:e>0?"+1 Salvo Trajectory Everywhere":"Standard 1x Pipeline",next:"+1 Salvo Trajectory Everywhere"})},adversaryOverdrive:{title:"ADVERSARY OVERDRIVE (CURSE)",category:"SIMULATION TORMENT / HIGH-STAKES",description:"Overclocks adversary generation algorithms. Increases enemy spawn density and speed by +8% per rank, but boosts shard XP yield by +12% and final Gnosis earned by +20% per rank!",formatDelta:e=>({current:e>0?`+${e*8}% Enemy Spd | +${e*12}% XP | +${e*20}% Gnosis`:"Nominal Simulation Pressure",next:`+${(e+1)*8}% Enemy Spd | +${(e+1)*12}% XP | +${(e+1)*20}% Gnosis`})},revivalReboot:{title:"EMERGENCY REBOOT CORE",category:"FAILSAFE / RESURRECTION",description:"Installs a hardware recovery failsafe. Upon process death, initiates an emergency kernel reboot once per run, restoring 60% HP, vaporizing hostile projectiles, and granting 3.5s invulnerability!",formatDelta:e=>({current:e>0?"1 Emergency Reboot per run":"No Failsafe Installed",next:"1 Emergency Reboot per run"})},corruptionMetaTier:{title:"ENTROPY THRESHOLD OVERRIDE",category:"SIMULATION OVERRIDE",description:"Bypasses simulation safety limits. Multiplies total Gnosis earned by +30% per rank. Reaching Rank 3 unlocks True Endless Mode.",formatDelta:e=>({current:`+${e*30}% Gnosis Yield${e>=3?" [True Endless Unlocked]":""}`,next:`+${(e+1)*30}% Gnosis Yield${e+1>=3?" [True Endless Unlocked]":""}`})}},Ku=class{container;hudOverlay;hitVignette;hpFill;shieldFill;xpFill;hpText;xpText;levelLabel;zoneTag;timerTag;killsTag;shardsTag;abilityRack;aimToggleBtn;muteBtn;modalContainer=null;modalOpenTime=0;inputLockMs=220;inputUnlocked=!1;onSelectUpgrade;onStartRun;onToggleAim;onToggleMute;onHotswapTrigger;onTogglePause;onSwitchRenderer;onCycleRenderer;onToggleDevConsole;constructor(e){this.container=e,this.createHUD(),this.createHitVignette()}createHitVignette(){this.hitVignette=document.createElement("div"),this.hitVignette.className="hit-vignette",this.container.appendChild(this.hitVignette)}createHUD(){this.hudOverlay=document.createElement("div"),this.hudOverlay.className="hud-overlay",this.hudOverlay.innerHTML=`
      <div class="hud-top-bar">
        <div class="hud-player-stats">
          <div class="hud-level-label">PROCESS LV.1</div>
          <div class="bar-container">
            <div class="hp-bar-fill" style="width: 100%;"></div>
            <div class="shield-bar-fill" style="width: 25%;"></div>
          </div>
          <div class="hud-bar-text hp-text">HP: 100/100</div>
          <div class="bar-container" style="height: 6px; margin-top: 2px;">
            <div class="xp-bar-fill" style="width: 0%;"></div>
          </div>
          <div class="hud-bar-text xp-text" style="color: #00ff41;">XP: 0/8</div>
        </div>

        <div class="hud-metrics">
          <div class="hud-zone-tag">ZONE 1: LEGACY NET</div>
          <div class="hud-timer-tag">15:00</div>
          <div style="color: #fff; font-size: 11px;">KILLS: <span class="hud-kills-val">0</span> / <span class="hud-milestone-val">20</span></div>
          <div class="hud-shards-tag">DATA SHARDS: <span class="hud-shards-val">0</span></div>
          <div class="hud-gate-status" style="font-size: 10px; font-weight: bold; margin-top: 2px;"></div>
        </div>
      </div>

      <div class="hud-bottom-bar">
        <div class="hud-abilities-rack"></div>
        <div class="hud-actions">
          <button class="cyber-btn aim-btn">AIM: AUTO</button>
          <button class="cyber-btn hotswap-btn">HOTSWAP (2)</button>
          <button class="cyber-btn audio-btn">AUDIO</button>
          <button class="cyber-btn pause-btn">PAUSE</button>
        </div>
      </div>
    `,this.container.appendChild(this.hudOverlay),this.hpFill=this.hudOverlay.querySelector(".hp-bar-fill"),this.shieldFill=this.hudOverlay.querySelector(".shield-bar-fill"),this.xpFill=this.hudOverlay.querySelector(".xp-bar-fill"),this.hpText=this.hudOverlay.querySelector(".hp-text"),this.xpText=this.hudOverlay.querySelector(".xp-text"),this.levelLabel=this.hudOverlay.querySelector(".hud-level-label"),this.zoneTag=this.hudOverlay.querySelector(".hud-zone-tag"),this.timerTag=this.hudOverlay.querySelector(".hud-timer-tag"),this.killsTag=this.hudOverlay.querySelector(".hud-kills-val"),this.shardsTag=this.hudOverlay.querySelector(".hud-shards-val"),this.abilityRack=this.hudOverlay.querySelector(".hud-abilities-rack"),this.aimToggleBtn=this.hudOverlay.querySelector(".aim-btn"),this.muteBtn=this.hudOverlay.querySelector(".audio-btn"),this.aimToggleBtn.addEventListener("click",()=>{this.onToggleAim&&this.onToggleAim()}),this.hudOverlay.querySelector(".hotswap-btn").addEventListener("click",()=>{this.onHotswapTrigger&&this.onHotswapTrigger()}),this.muteBtn.addEventListener("click",()=>{this.onToggleMute&&this.onToggleMute()}),this.hudOverlay.querySelector(".pause-btn").addEventListener("click",()=>{this.onTogglePause&&this.onTogglePause()})}update(e){const t=e.player,i=Math.max(0,Math.min(100,t.currentHp/t.maxHp*100)),n=Math.max(0,Math.min(100,t.shield/t.maxHp*100));this.hpFill.style.width=`${i}%`,this.shieldFill.style.width=`${n}%`,this.hpText.textContent=`HP: ${Math.round(t.currentHp)}/${t.maxHp} (SHIELD: ${Math.round(t.shield)})`;const s=Math.max(0,Math.min(100,t.xp/t.xpToNext*100));this.xpFill.style.width=`${s}%`,this.xpText.textContent=`XP: ${t.xp}/${t.xpToNext}`,this.levelLabel.textContent=`PROCESS LV.${t.level}`,this.zoneTag.textContent=e.currentZone.name.toUpperCase(),this.killsTag.textContent=`${e.zoneKillCount}`,this.hudOverlay.querySelector(".hud-milestone-val").textContent=`${e.currentZone.killMilestone}`,this.shardsTag.textContent=`${e.totalDataShards}`;const r=this.hudOverlay.querySelector(".hud-gate-status");if(r)if(e.tollBridge.unlocked){let o='<span style="color: #00ff41; text-shadow: 0 0 6px #00ff41;">▲ GATE OPEN: HEAD NORTH</span>';e.returnBridge&&(o+=' <span style="color: #00e5ff; margin-left: 6px;">▼ RETURN GATE: SOUTH</span>'),r.innerHTML=o}else{let o=`<span style="color: #667788;">GATE: ${e.zoneKillCount}/${e.currentZone.killMilestone} KILLS</span>`;e.returnBridge&&(o+=' <span style="color: #00e5ff; margin-left: 6px;">▼ RETURN: SOUTH</span>'),r.innerHTML=o}if(e.runMode==="normal"){const o=Math.max(0,e.targetSurvivalSeconds-e.totalRunTimeSeconds),l=Math.floor(o/60),c=Math.floor(o%60);this.timerTag.textContent=`${l.toString().padStart(2,"0")}:${c.toString().padStart(2,"0")}`}else{const o=Math.floor(e.totalRunTimeSeconds/60),l=Math.floor(e.totalRunTimeSeconds%60);this.timerTag.textContent=`ENDLESS ${o.toString().padStart(2,"0")}:${l.toString().padStart(2,"0")}`}this.aimToggleBtn.textContent=t.aimMode==="cursor"?"AIM: CURSOR":"AIM: AUTO",this.aimToggleBtn.classList.toggle("active",t.aimMode==="cursor");const a=this.hudOverlay.querySelector(".hotswap-btn");a.textContent=`${e.runMode==="normal"?`HOTSWAP (${t.hotswaps})`:"HOTSWAP (∞)"}${t.maxRevivals>0?` | REBOOT (${t.revivalsRemaining})`:""}`,this.updateAbilityRack(e),t.hitFlashTimeMs>0||e.recentHitEmissive>.5?this.hitVignette.classList.add("active"):this.hitVignette.classList.remove("active"),e.levelUpChoices&&!this.modalContainer?this.showLevelUpModal(e.levelUpChoices):!e.levelUpChoices&&this.modalContainer&&this.modalContainer.dataset.type==="levelup"&&this.closeModal()}updateAbilityRack(e){const t=e.player,i=t.abilitySlots,n=Array.from(t.abilities.values());let s="";for(let a=0;a<i;a++){const o=n[a];if(o){const l=Math.max(1,o.totalCooldownMs||100),c=Math.max(0,Math.min(100,(1-o.cooldownRemainingMs/l)*100)),d=o.cooldownRemainingMs===0;s+=`
          <div class="ability-slot-card ${d?"ready":""}" title="${o.definitionId}">
            <div class="ability-slot-cd-overlay" style="height: ${100-c}%;"></div>
            <div class="ability-slot-cd-bar" style="width: ${c}%;"></div>
            <div class="ability-slot-icon" style="z-index: 3;">${o.definitionId.slice(0,4).toUpperCase()}</div>
            <div class="ability-slot-level" style="z-index: 3;">L${o.level}</div>
          </div>
        `}else s+=`
          <div class="ability-slot-card empty">
            <div class="ability-slot-icon">[+]</div>
          </div>
        `}const r=Object.entries(t.stats.activeModifiers||{});if(r.length>0){s+='<div class="hud-modifiers-row">';for(const[a,o]of r)s+=`<span class="modifier-badge" title="${a}">${a.slice(0,3).toUpperCase()} <span style="color:#00ff41;">x${o}</span></span>`;s+="</div>"}this.abilityRack.innerHTML=s}showLevelUpModal(e){this.closeModal(),this.modalContainer=document.createElement("div"),this.modalContainer.className="modal-overlay",this.modalContainer.dataset.type="levelup";const t=e.length;let i="";e.forEach((n,s)=>{const r=n.isEvolution,a=n.type==="fusion_synthesis",o=n.type==="system_modifier",l=`[${s+1}]`,c=a||r?"upgrade-card evolution":"upgrade-card",d=a?"#ffaa00":o?"#00e5ff":"#00ff41",h=a?"HYBRID FUSION":o?"SYSTEM MOD":n.category.toUpperCase();i+=`
        <div class="${c}" data-index="${s}" style="${a?"border-color: #ffaa00; box-shadow: 0 0 15px rgba(255, 170, 0, 0.35);":""}">
          <div class="upgrade-card-header">
            <div class="upgrade-card-title">${l} ${n.title}</div>
            <div class="upgrade-card-badge" style="background: ${d}; color: #070b10;">${h}</div>
          </div>
          <div class="upgrade-card-deltas">
            ${n.statDeltas.map(u=>`<div>• ${u}</div>`).join("")}
          </div>
        </div>
      `}),this.modalContainer.innerHTML=`
      <div class="modal-card-container">
        <div class="modal-header">
          <div class="modal-title">INSTRUCTION UPGRADE</div>
          <div class="modal-subtitle">SELECT 1 HARDWARE EXTENSION OR SUBROUTINE MUTATION</div>
          <div class="debounce-lock-tag">[BUFFERING INPUT BUS...]</div>
        </div>
        ${i}
      </div>
    `,this.container.appendChild(this.modalContainer),this.modalOpenTime=Date.now(),this.inputUnlocked=!1,setTimeout(()=>{this.inputUnlocked=!0;const n=this.modalContainer?.querySelector(".debounce-lock-tag");n&&(n.textContent=`[SELECT OR PRESS 1-${t}]`)},this.inputLockMs),this.modalContainer.querySelectorAll(".upgrade-card").forEach(n=>{n.addEventListener("click",()=>{if(!this.inputUnlocked)return;const s=parseInt(n.getAttribute("data-index")||"0");this.selectCard(s)})})}showPauseModal(e){this.closeModal(),this.modalContainer=document.createElement("div"),this.modalContainer.className="modal-overlay",this.modalContainer.dataset.type="pause";const t=e.player,i=t.stats;let n="";t.abilities.forEach(a=>{const o=a.tier===0?"Base":a.tier===1?"Evolved (T1)":a.tier===2?"Exploit (T2)":"Kernel (T3)";n+=`
        <div style="background: #090e16; border: 1px solid #2a3d54; padding: 8px 12px; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <span style="color: #00e5ff; font-weight: bold;">${a.definitionId.toUpperCase()}</span>
            <span style="font-size: 11px; color: #7da0b8; margin-left: 8px;">Lv.${a.level} (${o})</span>
          </div>
          <div style="font-size: 11px; color: #00ff41;">
            Branch Choices: ${a.selectedBranches.length>0?a.selectedBranches.map(l=>l===0?"Alpha":"Beta").join(" ➔ "):"Base"}
          </div>
        </div>
      `}),this.modalContainer.innerHTML=`
      <div class="modal-card-container" style="max-width: 650px;">
        <div class="modal-header">
          <div class="modal-title">PROCESS PAUSED</div>
          <div class="modal-subtitle">SYSTEM HARDWARE SPECS & TELEMETRY MATRIX</div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 11px; background: #070b10; border: 1px solid var(--cyan-primary); padding: 12px;">
          <div><span style="color:#7da0b8;">Core Health / Shield:</span> <b style="color:#fff;">${Math.round(t.currentHp)}/${t.maxHp} (Shield: ${Math.round(t.shield)})</b></div>
          <div><span style="color:#7da0b8;">Armor (Flat Absorption):</span> <b style="color:#00ff41;">${i.armor||0} DMG</b></div>
          <div><span style="color:#7da0b8;">Attack Strength Multiplier:</span> <b style="color:#00e5ff;">${Math.round(i.damageMultiplier*100)}%</b></div>
          <div><span style="color:#7da0b8;">Clock Speed / Cooldown:</span> <b style="color:#00e5ff;">${Math.round(1/i.cooldownMultiplier*100)}%</b></div>
          <div><span style="color:#7da0b8;">Movement Velocity:</span> <b style="color:#fff;">${Math.round(t.speed*i.speedMultiplier)} px/s</b></div>
          <div><span style="color:#7da0b8;">Salvo Trajectories:</span> <b style="color:#ffaa00;">${1+(i.extraProjectiles||0)} per burst</b></div>
          <div><span style="color:#7da0b8;">Projectile Velocity:</span> <b style="color:#fff;">${Math.round(i.projectileSpeedMultiplier*100)}%</b></div>
          <div><span style="color:#7da0b8;">AoE Broadcast Radius:</span> <b style="color:#00e5ff;">${Math.round(i.aoeRadiusMultiplier*100)}%</b></div>
          <div><span style="color:#7da0b8;">Passive Regeneration:</span> <b style="color:#00ff41;">+${i.hpRegenPerSec.toFixed(1)} HP/s</b></div>
          <div><span style="color:#7da0b8;">Packet Vacuum (Magnet):</span> <b style="color:#fff;">${t.pickupRadius} px</b></div>
          <div><span style="color:#7da0b8;">Telemetry / XP Yield:</span> <b style="color:#00ff41;">${Math.round(i.xpGainMultiplier*100)}%</b></div>
          <div><span style="color:#7da0b8;">Ballistic Pierce / Ricochet:</span> <b style="color:#ffaa00;">+${i.pierceBonus||0} / +${i.ricochetBonus||0}</b></div>
          <div><span style="color:#7da0b8;">Adversary Curse:</span> <b style="color:#ff0055;">+${(e.adversaryCurseLevel||0)*8}% Spd / +${(e.adversaryCurseLevel||0)*20}% Gnosis</b></div>
          <div><span style="color:#7da0b8;">Emergency Reboots:</span> <b style="color:#00ff41;">${t.revivalsRemaining} / ${t.maxRevivals} Ready</b></div>
        </div>

        <div style="margin-top: 8px;">
          <div style="font-size: 12px; font-weight: bold; color: var(--cyan-primary); margin-bottom: 4px;">EQUIPPED SUBROUTINE TREE:</div>
          <div style="display: flex; flex-direction: column; gap: 4px; max-height: 140px; overflow-y: auto;">
            ${n}
          </div>
        </div>

        <div style="display: flex; justify-content: center; gap: 10px; margin-top: 14px; flex-wrap: wrap;">
          <button class="cyber-btn dev-console-btn" style="background: #09141f; color: #00ff41; border-color: #00ff41; font-size: 13px; padding: 8px 16px;">DEV CONSOLE [~]</button>
          <button class="cyber-btn switch-renderer-btn" style="background: #00e5ff; color: #070b10; border-color: #00e5ff; font-size: 13px; padding: 8px 16px;">SWITCH RENDERER [F2]</button>
          <button class="cyber-btn resume-btn" style="background: #00ff41; color: #070b10; border-color: #00ff41; font-size: 14px; padding: 8px 24px;">RESUME INCARNATION [ESC]</button>
        </div>
      </div>
    `,this.container.appendChild(this.modalContainer);const s=this.modalContainer.querySelector(".dev-console-btn");s&&s.addEventListener("click",()=>{this.onToggleDevConsole&&this.onToggleDevConsole()});const r=this.modalContainer.querySelector(".switch-renderer-btn");r&&r.addEventListener("click",()=>{this.onCycleRenderer&&this.onCycleRenderer()}),this.modalContainer.querySelector(".resume-btn").addEventListener("click",()=>{this.closeModal(),e.paused=!1})}selectCard(e){!this.inputUnlocked||!this.modalContainer||this.modalContainer.dataset.type!=="levelup"||(this.inputUnlocked=!1,this.closeModal(),this.onSelectUpgrade&&this.onSelectUpgrade(e))}showPreRunModal(e){this.closeModal(),this.modalContainer=document.createElement("div"),this.modalContainer.className="modal-overlay",this.modalContainer.dataset.type="prerun";let t="";gn.forEach((o,l)=>{t+=`
        <div class="archetype-option ${l===0?"selected":""}" data-id="${o.id}">
          <div class="archetype-name">${o.name}</div>
          <div style="font-size: 11px; color: #00ff41;">${o.subtitle}</div>
          <div class="archetype-desc">${o.description}</div>
          <div style="font-size: 10px; color: #00e5ff; margin-top: 4px;">
            Affinities: ${o.affinities.join(", ")} | Corruptions: ${o.corruptions.join(", ")||"None"}
          </div>
        </div>
      `});const i=e.getGnosis().unlockedTrueEndless;this.modalContainer.innerHTML=`
      <div class="modal-card-container" style="max-width: 600px;">
        <div class="modal-header">
          <div class="modal-title">CYBERGNOSIS</div>
          <div class="modal-subtitle">SELECT INCARNATION ARCHETYPE</div>
        </div>

        <div class="archetype-grid">
          ${t}
        </div>

        <div style="display: flex; gap: 8px; justify-content: center; margin-top: 12px;">
          <button class="cyber-btn run-mode-btn active" data-mode="normal">NORMAL (15 MIN)</button>
          <button class="cyber-btn run-mode-btn" data-mode="endless">ENDLESS</button>
          ${i?'<button class="cyber-btn run-mode-btn" data-mode="true_endless">TRUE ENDLESS</button>':""}
        </div>

        <div style="display: flex; gap: 10px; justify-content: center; margin-top: 14px;">
          <button class="cyber-btn start-run-btn" style="background: #00ff41; color: #070b10; border-color: #00ff41; font-size: 14px; padding: 10px 24px;">LAUNCH PROCESS</button>
          <button class="cyber-btn gnosis-tree-btn">GNOSIS TREE</button>
          <button class="cyber-btn codex-btn">CODEX</button>
        </div>
      </div>
    `,this.container.appendChild(this.modalContainer);let n=gn[0].id,s="normal";const r=this.modalContainer.querySelectorAll(".archetype-option");r.forEach(o=>{o.addEventListener("click",()=>{r.forEach(l=>l.classList.remove("selected")),o.classList.add("selected"),n=o.getAttribute("data-id")||gn[0].id})});const a=this.modalContainer.querySelectorAll(".run-mode-btn");a.forEach(o=>{o.addEventListener("click",()=>{a.forEach(l=>l.classList.remove("active")),o.classList.add("active"),s=o.getAttribute("data-mode")||"normal"})}),this.modalContainer.querySelector(".start-run-btn").addEventListener("click",()=>{this.closeModal(),this.onStartRun&&this.onStartRun(n,s)}),this.modalContainer.querySelector(".gnosis-tree-btn").addEventListener("click",()=>{this.showGnosisTreeModal(e)}),this.modalContainer.querySelector(".codex-btn").addEventListener("click",()=>{this.showCodexModal(e)})}showGameOverModal(e,t){this.closeModal(),this.modalContainer=document.createElement("div"),this.modalContainer.className="modal-overlay",this.modalContainer.dataset.type="gameover";const i=e.victory,n=i?"TRANSCENDENCE ACHIEVED":"INCARNATION TERMINATED",s=Math.floor(e.totalRunTimeSeconds/60),r=Math.floor(e.totalRunTimeSeconds%60);this.modalContainer.innerHTML=`
      <div class="modal-card-container">
        <div class="modal-header">
          <div class="modal-title" style="color: ${i?"#00ff41":"#ff0055"};">${n}</div>
          <div class="modal-subtitle">CORE DE-ALLOCATION REPORT</div>
        </div>

        <div style="background: #090e16; border: 1px solid #2a3d54; padding: 16px; display: flex; flex-direction: column; gap: 8px;">
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #7da0b8;">Survival Duration:</span>
            <span style="font-weight: bold; color: #00e5ff;">${s}m ${r}s</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #7da0b8;">Hostile ICE Terminated:</span>
            <span style="font-weight: bold; color: #fff;">${e.killCount}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #7da0b8;">Deepest Subnet Reached:</span>
            <span style="font-weight: bold; color: #ffaa00;">${e.currentZone.name}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #7da0b8;">Data Shards Collected:</span>
            <span style="font-weight: bold; color: #ffaa00;">${e.totalDataShards}</span>
          </div>
          <div style="display: flex; justify-content: space-between; border-top: 1px solid #2a3d54; padding-top: 8px; margin-top: 4px;">
            <span style="color: #00ff41; font-weight: bold;">Gnosis Acquired:</span>
            <span style="font-weight: bold; color: #00ff41; font-size: 16px;">+${e.gnosisEarnedThisRun}</span>
          </div>
        </div>

        <div style="display: flex; gap: 10px; justify-content: center; margin-top: 14px;">
          <button class="cyber-btn restart-btn" style="background: #00e5ff; color: #070b10; border-color: #00e5ff;">NEXT INCARNATION</button>
        </div>
      </div>
    `,this.container.appendChild(this.modalContainer),this.modalContainer.querySelector(".restart-btn").addEventListener("click",()=>{this.showPreRunModal(t)})}showGnosisTreeModal(e){this.closeModal(),this.modalContainer=document.createElement("div"),this.modalContainer.className="modal-overlay",this.modalContainer.dataset.type="gnosis";const t=e.getGnosis(),i=["processHp","processSpeed","processDamage","pickupRadius","affinityDepth","corruptionResistance","poolExpansion","factionIntel","codexResonance","omniTrajectory","adversaryOverdrive","revivalReboot","corruptionMetaTier"];let n="";i.forEach(s=>{const r=t.upgrades[s],a=e.getUpgradeCost(s),o=Xu[s],l=Qs[s]||{baseCost:15,costMultiplier:1.5,maxRank:10},c=t.unlockedUncappedMode&&l.maxRank>1?99:l.maxRank,d=o.formatDelta(r),h=r>=c,u=t.gnosisPoints>=a;n+=`
        <div class="gnosis-upgrade-row">
          <div class="gnosis-upgrade-info">
            <div style="display: flex; justify-content: space-between; align-items: baseline;">
              <div class="gnosis-upgrade-title">${o.title}</div>
              <div class="gnosis-upgrade-level">RANK ${r} / ${c}</div>
            </div>
            <div class="gnosis-upgrade-category">${o.category}</div>
            <div class="gnosis-upgrade-desc">${o.description}</div>
            <div class="gnosis-upgrade-delta">
              <span style="color: #7da0b8;">Current:</span> <span style="color: #fff; font-weight: bold;">${d.current}</span>
              ${h?'<br><span style="color: #ffaa00; font-weight: bold;">[MAX RANK REACHED]</span>':`<br><span style="color: #00ff41;">Next Rank: ${d.next}</span>`}
            </div>
          </div>
          <button class="cyber-btn buy-upgrade-btn" data-key="${s}" ${h||!u?'disabled style="opacity: 0.5; cursor: not-allowed;"':""} style="margin-top: 8px; width: 100%;">
            ${h?"MAX LEVEL":`UPGRADE (${a} GNOSIS)`}
          </button>
        </div>
      `}),this.modalContainer.innerHTML=`
      <div class="modal-card-container" style="max-width: 720px;">
        <div class="modal-header">
          <div class="modal-title">GNOSIS MATRIX</div>
          <div class="modal-subtitle">PERMANENT PROCESS ARCHITECTURE UPGRADES</div>
          <div style="font-size: 13px; color: #7da0b8; margin-top: 4px;">
            AVAILABLE GNOSIS: <span style="color: #00ff41; font-weight: bold; font-size: 16px;">${t.gnosisPoints}</span> | INCARNATIONS: <span style="color: #00e5ff;">${t.totalRuns}</span>
          </div>
        </div>

        <div class="gnosis-tree-grid">
          ${n}
        </div>

        <div style="display: flex; justify-content: center; margin-top: 14px;">
          <button class="cyber-btn back-btn" style="padding: 8px 24px;">RETURN TO SELECTION</button>
        </div>
      </div>
    `,this.container.appendChild(this.modalContainer),this.modalContainer.querySelectorAll(".buy-upgrade-btn").forEach(s=>{s.addEventListener("click",()=>{const r=s.getAttribute("data-key");e.buyUpgrade(r)&&this.showGnosisTreeModal(e)})}),this.modalContainer.querySelector(".back-btn").addEventListener("click",()=>{this.showPreRunModal(e)})}showCodexModal(e){this.closeModal(),this.modalContainer=document.createElement("div"),this.modalContainer.className="modal-overlay",this.modalContainer.dataset.type="codex";const t=e.getCodex();let i="";$o.forEach(s=>{const r=t.discoveredEntries.includes(s.id);i+=`
        <div class="codex-card ${r?"unlocked":"locked"}">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div class="codex-card-title">${r?s.title:"0x???: [ENCRYPTED MEMORY SECTOR]"}</div>
            <div class="codex-card-category">${s.category}</div>
          </div>
          <div class="codex-card-body" style="margin-top: 4px;">
            ${r?s.content:`<span style="color: #7da0b8; font-style: italic;">Decryption Trigger: ${s.conditionDescription}</span>`}
          </div>
        </div>
      `}),this.modalContainer.innerHTML=`
      <div class="modal-card-container" style="max-width: 680px;">
        <div class="modal-header">
          <div class="modal-title">CODEX & VISUAL MATRIX</div>
          <div class="modal-subtitle">DISCOVERIES & GRAPHICS ENGINE SELECTOR</div>
        </div>

        <div style="background: #090e16; border: 1px solid #2a3d54; padding: 12px; margin-bottom: 12px;">
          <div style="font-size: 12px; font-weight: bold; color: #00e5ff; margin-bottom: 6px; letter-spacing: 0.5px;">GRAPHICS RENDERER SELECTOR</div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button class="cyber-btn renderer-btn active" data-id="three_wireframe">3D WIREFRAME (DEFAULT)</button>
            <button class="cyber-btn renderer-btn" data-id="ascii_2d">2D ASCII (SECRET)</button>
            <button class="cyber-btn renderer-btn" data-id="ascii_3d">3D ASCII (SECRET)</button>
          </div>
          <div style="font-size: 10px; color: #7da0b8; margin-top: 6px;">
            * Secret Terminal Code: Entering KONAMI code (↑ ↑ ↓ ↓ ← → ← → B A) unlocks hidden terminal renderers at any time.
          </div>
        </div>

        <div style="font-size: 12px; font-weight: bold; color: #00ff41; margin-bottom: 6px; letter-spacing: 0.5px;">KERNEL ARCHIVE LOGS</div>
        <div class="codex-grid">
          ${i}
        </div>

        <div style="display: flex; justify-content: center; margin-top: 14px;">
          <button class="cyber-btn back-btn" style="padding: 8px 24px;">RETURN TO SELECTION</button>
        </div>
      </div>
    `,this.container.appendChild(this.modalContainer);const n=this.modalContainer.querySelectorAll(".renderer-btn");n.forEach(s=>{s.addEventListener("click",()=>{n.forEach(a=>a.classList.remove("active")),s.classList.add("active");const r=s.getAttribute("data-id")||"three_wireframe";this.onSwitchRenderer&&this.onSwitchRenderer(r)})}),this.modalContainer.querySelector(".back-btn").addEventListener("click",()=>{this.showPreRunModal(e)})}closeModal(){this.inputUnlocked=!1,this.modalContainer&&this.modalContainer.parentElement&&(this.modalContainer.parentElement.removeChild(this.modalContainer),this.modalContainer=null)}},qu=class{container;overlay;logElement;inputElement;statusElement;sim=null;game=null;isOpen=!1;wasPausedBeforeOpen=!1;commandHistory=[];historyIndex=-1;unlocked=!0;constructor(e,t){this.container=e,this.game=t,this.createDom(),this.bindEvents(),this.exposeGlobal()}setSim(e){this.sim=e,this.sim.onBreakpointHit=(t,i)=>{this.open(!0),this.log(`🛑 [BREAKPOINT HIT] #${t.id}: "${t.condition}"`,"error"),this.log(`   Sim Frame: ${i.frame} | Run Time: ${i.time.toFixed(2)}s | Kills: ${i.kills}`,"warn"),i.player&&this.log(`   Player HP: ${Math.round(i.player.currentHp)}/${i.player.maxHp} | Level: ${i.player.level}`,"info"),this.updateStatus()},this.exposeGlobal()}createDom(){this.overlay=document.createElement("div"),this.overlay.className="cyber-dev-console",this.overlay.style.display="none",this.overlay.innerHTML=`
      <div class="cyber-dev-header">
        <div class="cyber-dev-title">
          <span class="cyber-dev-glitch-badge">CYBER:GDB</span>
          <span>DEV CONSOLE & SIMULATION INSPECTOR</span>
          <span class="cyber-dev-status-tag" id="cyber-dev-status">STANDBY</span>
        </div>
        <div class="cyber-dev-controls">
          <button class="cyber-dev-btn" data-action="step1">STEP [1F]</button>
          <button class="cyber-dev-btn" data-action="step10">STEP [10F]</button>
          <button class="cyber-dev-btn" data-action="resume">RESUME [C]</button>
          <button class="cyber-dev-btn" data-action="clear">CLS</button>
          <button class="cyber-dev-btn cyber-dev-close-btn" data-action="close">✕</button>
        </div>
      </div>

      <div class="cyber-dev-quickbar">
        <button class="cyber-dev-pill" data-cmd="god">TOGGLE GOD</button>
        <button class="cyber-dev-pill" data-cmd="heal">MAX HEAL</button>
        <button class="cyber-dev-pill" data-cmd="killall">KILL ALL</button>
        <button class="cyber-dev-pill" data-cmd="slots 8">SLOTS: 8</button>
        <button class="cyber-dev-pill" data-cmd="weapons">LIST WEAPONS</button>
        <button class="cyber-dev-pill" data-cmd="dump">TELEMETRY DUMP</button>
        <button class="cyber-dev-pill" data-cmd="gnosis 1000">+1000 GNOSIS</button>
        <button class="cyber-dev-pill" data-cmd="help">HELP [?]</button>
      </div>

      <div class="cyber-dev-log" id="cyber-dev-log">
        <div class="cyber-dev-line info">CYBERGNOSIS GDB-Style Interactive Dev Console v1.0.0 Ready.</div>
        <div class="cyber-dev-line dim">Type 'help' or '?' for command reference. Direct JS expressions supported (e.g. 'player.speed = 300').</div>
        <div class="cyber-dev-line dim">Press [~] or [\`] or [ESC] to toggle. Gameplay is FROZEN while console is active.</div>
      </div>

      <div class="cyber-dev-input-row">
        <span class="cyber-dev-prompt">cyber:gdb&gt;&gt;</span>
        <input type="text" class="cyber-dev-input" id="cyber-dev-input" placeholder="Enter command, breakpoint (e.g. 'b player.currentHp < 30'), or JS expression..." spellcheck="false" autocomplete="off" />
      </div>
    `,this.container.appendChild(this.overlay),this.logElement=this.overlay.querySelector("#cyber-dev-log"),this.inputElement=this.overlay.querySelector("#cyber-dev-input"),this.statusElement=this.overlay.querySelector("#cyber-dev-status")}bindEvents(){this.overlay.querySelectorAll(".cyber-dev-btn").forEach(e=>{e.addEventListener("click",t=>{const i=t.currentTarget.dataset.action;i==="close"?this.close():i==="resume"?this.resumeAndClose():i==="step1"?this.step(1):i==="step10"?this.step(10):i==="clear"&&this.clear()})}),this.overlay.querySelectorAll(".cyber-dev-pill").forEach(e=>{e.addEventListener("click",t=>{const i=t.currentTarget.dataset.cmd;i&&(this.execute(i),this.inputElement.focus())})}),this.inputElement.addEventListener("keydown",e=>{if(e.key==="Enter"){const t=this.inputElement.value.trim();t&&(this.commandHistory.push(t),this.historyIndex=this.commandHistory.length,this.inputElement.value="",this.execute(t))}else e.key==="ArrowUp"?(e.preventDefault(),this.historyIndex>0&&(this.historyIndex--,this.inputElement.value=this.commandHistory[this.historyIndex])):e.key==="ArrowDown"?(e.preventDefault(),this.historyIndex<this.commandHistory.length-1?(this.historyIndex++,this.inputElement.value=this.commandHistory[this.historyIndex]):(this.historyIndex=this.commandHistory.length,this.inputElement.value="")):e.key==="Tab"?(e.preventDefault(),this.autocomplete()):e.key==="Escape"?(e.preventDefault(),this.close()):(e.key==="`"||e.key==="~")&&(e.preventDefault(),this.close())}),window.addEventListener("keydown",e=>{(e.key==="`"||e.key==="~"||e.key==="F1")&&(e.preventDefault(),this.toggle())})}toggle(){this.isOpen?this.close():this.open()}open(e=!1){this.isOpen||(this.isOpen=!0,this.overlay.style.display="flex",this.sim&&(this.wasPausedBeforeOpen=this.sim.state.paused,this.sim.state.paused=!0),this.updateStatus(),this.inputElement.focus(),e||this.log(`--- DEV CONSOLE ACTIVE (GAMEPLAY FROZEN AT FRAME ${this.sim?.frameCount||0}) ---`,"warn"))}close(){this.isOpen&&(this.isOpen=!1,this.overlay.style.display="none",this.sim&&!this.wasPausedBeforeOpen&&(this.sim.state.paused=!1))}resumeAndClose(){this.sim&&(this.sim.state.paused=!1,this.wasPausedBeforeOpen=!1),this.close()}updateStatus(){if(!this.sim){this.statusElement.textContent="NO ACTIVE SIM",this.statusElement.style.color="#7da0b8";return}const e=this.sim.breakpoints.size,t=this.sim.frameCount,i=this.sim.godMode?" [GOD]":"";this.statusElement.textContent=`FROZEN (FRAME ${t}) | BP: ${e}${i}`,this.statusElement.style.color="#00ff41"}log(e,t="info"){const i=document.createElement("div");i.className=`cyber-dev-line ${t}`,i.textContent=e,this.logElement.appendChild(i),this.logElement.scrollTop=this.logElement.scrollHeight}clear(){this.logElement.innerHTML=""}step(e=1){if(!this.sim){this.log("Error: No active simulation to step.","error");return}for(let t=0;t<e;t++){const i=this.sim.stepFrame(.016666666666666666);if(this.game&&this.game.currentRenderer&&this.game.currentRenderer.render(this.sim.state,1/60),this.game&&this.game.hud&&this.game.hud.update(this.sim.state),i){this.log(`🛑 Step interrupted by Breakpoint #${i.id}: "${i.condition}" at frame ${this.sim.frameCount}`,"error"),this.updateStatus();return}}this.log(`Stepped ${e} frame(s). Current frame: ${this.sim.frameCount} (time: ${this.sim.state.totalRunTimeSeconds.toFixed(2)}s, kills: ${this.sim.state.killCount})`,"success"),this.updateStatus()}execute(e){const t=e.trim();if(!t)return;this.log(`>> ${t}`,"cmd");const i=t.split(/\s+/),n=i[0].toLowerCase(),s=i.slice(1);try{switch(n){case"help":case"?":this.printHelp();return;case"clear":case"cls":this.clear();return;case"step":case"s":case"n":case"next":{const r=parseInt(s[0],10)||1;this.step(r);return}case"continue":case"c":case"run":case"resume":this.resumeAndClose();return;case"freeze":case"pause":this.sim&&(this.sim.state.paused=!0,this.wasPausedBeforeOpen=!0,this.log("Simulation explicitly frozen.","warn"),this.updateStatus());return;case"break":case"b":{if(!this.sim)throw new Error("No simulation active.");const r=s.join(" ");if(!r)throw new Error('Usage: break <expression> (e.g. "b player.currentHp < 30")');const a=this.sim.addBreakpoint(r);return this.log(`✓ Breakpoint #${a.id} installed: "${a.condition}"`,"success"),this.updateStatus(),a}case"breaks":case"info":if(!this.sim)throw new Error("No simulation active.");if(this.sim.breakpoints.size===0){this.log("No active breakpoints.","dim");return}this.log("ACTIVE BREAKPOINTS:","info"),this.sim.breakpoints.forEach(r=>{this.log(`  [${r.id}] "${r.condition}" | Hits: ${r.hitCount} | Enabled: ${r.enabled}`,"info")});return;case"unbreak":case"del":case"d":{if(!this.sim)throw new Error("No simulation active.");const r=s[0]||"all";this.sim.removeBreakpoint(r)?this.log(`✓ Removed breakpoint(s): ${r}`,"success"):this.log(`Breakpoint ${r} not found.`,"error"),this.updateStatus();return}case"god":if(!this.sim)throw new Error("No simulation active.");return this.sim.godMode=!this.sim.godMode,this.log(`God Mode is now: ${this.sim.godMode?"ENABLED (INVINCIBLE)":"DISABLED"}`,this.sim.godMode?"success":"warn"),this.updateStatus(),this.sim.godMode;case"heal":{if(!this.sim)throw new Error("No simulation active.");const r=this.sim.state.player,a=parseInt(s[0],10);return r.currentHp=isNaN(a)?r.maxHp:Math.min(r.maxHp,r.currentHp+a),r.shield=r.maxShield,this.log(`✓ Player HP restored to ${Math.round(r.currentHp)}/${r.maxHp} (Shield: ${r.shield})`,"success"),r.currentHp}case"killall":{if(!this.sim)throw new Error("No simulation active.");const r=this.sim.killAllEnemies();return this.log(`✓ Terminated all ${r} active hostiles and harvested telemetry shards.`,"success"),r}case"slots":{if(!this.sim)throw new Error("No simulation active.");const r=parseInt(s[0],10);if(isNaN(r)||r<1)throw new Error("Usage: slots <1-16>");return this.sim.setSlots(r),this.log(`✓ Available weapon slots set to ${this.sim.state.player.abilitySlots}`,"success"),r}case"give":{if(!this.sim)throw new Error("No simulation active.");const r=s[0];if(!r)throw new Error("Usage: give <weaponId> [level=1] [tier=0] [branch1=0] [branch2=0]");const a=parseInt(s[1],10)||1,o=parseInt(s[2],10)||0,l=s[3]!==void 0?parseInt(s[3],10):0,c=s[4]!==void 0?parseInt(s[4],10):0,d=o>0?o===1?[l]:[l,c]:[],h=this.sim.giveWeapon(r,a,o,d);return h?this.log(`✓ Equipped/Upgraded [${r}] to Lv.${a} (Tier ${o}, Branches: [${d.join(",")}])`,"success"):this.log(`Error: Unknown weapon ID "${r}". Type 'weapons' for catalog.`,"error"),h}case"remove":case"rm":{if(!this.sim)throw new Error("No simulation active.");const r=s[0];if(!r)throw new Error("Usage: remove <weaponId>");const a=this.sim.removeWeapon(r);return a?this.log(`✓ Removed subroutine [${r}] from player.`,"success"):this.log(`Subroutine [${r}] not currently equipped.`,"warn"),a}case"weapons":return this.log("REGISTERED SUBROUTINES & WEAPONS:","info"),Object.keys(Ot).forEach(r=>{const a=Ot[r];this.log(`  ${r.padEnd(22)} | ${a.name.padEnd(22)} | [${a.category}] (Max Lv.${a.maxLevel})`,"dim")}),Object.keys(Ot);case"spawn":{if(!this.sim)throw new Error("No simulation active.");const r=s[0]||"basic",a=parseInt(s[1],10)||1,o=s[2]||(this.sim.state.currentZone.index===1?"daemons":"ice");for(let l=0;l<a;l++)this.sim.spawnEnemy(r,o);return this.log(`✓ Spawned ${a}x hostile ${r} (${o}).`,"success"),a}case"gnosis":{if(!this.sim)throw new Error("No simulation active.");const r=parseInt(s[0],10)||500;return this.sim.metaManager.grantGnosis(r),this.sim.state.gnosisEarnedThisRun+=r,this.log(`✓ Granted +${r} persistent Gnosis. (Total: ${this.sim.metaManager.getGnosis().gnosisPoints})`,"success"),this.sim.metaManager.getGnosis().gnosisPoints}case"zone":{if(!this.sim)throw new Error("No simulation active.");const r=isNaN(parseInt(s[0],10))?s[0]:parseInt(s[0],10),a=this.sim.jumpToZone(r);return a?this.log(`✓ Subnet warp successful: Jumped to Zone "${this.sim.state.currentZone.name}"`,"success"):this.log(`Failed to jump to zone: ${s[0]}`,"error"),a}case"curse":{if(!this.sim)throw new Error("No simulation active.");const r=Math.max(0,Math.min(5,parseInt(s[0],10)||0));return this.sim.state.adversaryCurseLevel=r,this.log(`✓ Adversary Overdrive Curse set to Rank ${r} (+${r*8}% Spd / +${r*20}% Gnosis)`,"success"),r}case"speed":{const r=parseFloat(s[0])||1;return this.game&&(this.game.timescale=Math.max(.1,Math.min(5,r)),this.log(`✓ Simulation timescale set to ${this.game.timescale}x`,"success")),r}case"peek":case"p":case"print":{const r=s.join(" ");if(!r)throw new Error("Usage: peek <expression>");const a=this.evalExpression(r);return this.formatResult(a),a}case"dump":this.printTelemetryDump();return;default:{const r=this.evalExpression(t);return this.formatResult(r),r}}}catch(r){this.log(`ERR: ${r.message}`,"error"),console.error(r)}}evalExpression(e){const t={game:this.game,sim:this.sim,state:this.sim?.state,player:this.sim?.state.player,enemies:this.sim?.state.enemies,projectiles:this.sim?.state.projectiles,aoes:this.sim?.state.aoeZones,pickups:this.sim?.state.pickups,meta:this.sim?.metaManager,abilities:Ot,zones:Xt,dev:this,window};return new Function(...Object.keys(t),`return (${e});`)(...Object.values(t))}formatResult(e){if(e===void 0)this.log("undefined","dim");else if(e===null)this.log("null","dim");else if(typeof e=="object")try{const t=JSON.stringify(e,(i,n)=>n instanceof Map?Object.fromEntries(n.entries()):n instanceof Set?Array.from(n.values()):typeof n=="function"?"[Function]":n,2);this.log(t,"info")}catch{this.log(String(e),"info")}else this.log(String(e),"success")}printTelemetryDump(){if(!this.sim){this.log("No simulation active.","error");return}const e=this.sim.state,t=e.player;this.log("================= TELEMETRY MATRIX DUMP =================","warn"),this.log(`ZONE: ${e.currentZone.name} (Idx: ${e.currentZone.index}) | RUN TIME: ${e.totalRunTimeSeconds.toFixed(1)}s | KILLS: ${e.killCount}`,"info"),this.log(`PLAYER CORE: HP ${Math.round(t.currentHp)}/${t.maxHp} | Shield: ${t.shield} | Armor: ${t.stats.armor||0} | Speed: ${t.speed} px/s`,"info"),this.log(`INVENTORY: ${t.abilities.size}/${t.abilitySlots} Slots Occupied | Hotswaps: ${t.hotswaps} | Level: ${t.level} (XP: ${t.xp}/${t.xpToNext})`,"info"),this.log(`ENTITIES: Hostiles: ${e.enemies.length} | Projectiles: ${e.projectiles.length} | AoE Zones: ${e.aoeZones.length} | Pickups: ${e.pickups.length}`,"info"),this.log("ACTIVE EQUIPPED SUBROUTINES:","info"),t.abilities.forEach((i,n)=>{this.log(`  • [${n}] Lv.${i.level} Tier ${i.tier} (Branches: [${i.selectedBranches.join(",")}]) CD: ${i.cooldownRemainingMs.toFixed(0)}/${i.totalCooldownMs}ms`,"dim")}),this.log("=========================================================","warn")}printHelp(){this.log("CYBERGNOSIS GDB-STYLE DEBUGGER COMMAND REFERENCE:","warn"),this.log('  break <expr> | b <expr>    : Set breakpoint (e.g. "b player.currentHp < 30" or "b kills >= 20")',"info"),this.log("  breaks | info              : List all registered breakpoints and hit counts","info"),this.log("  unbreak <id|all> | del <id>: Remove a breakpoint by ID or remove all","info"),this.log("  step [n] | s [n]           : Advance simulation by exactly 1 or N frames","info"),this.log("  continue | c | resume      : Unfreeze simulation and continue gameplay","info"),this.log("  freeze | pause             : Freeze simulation frame","info"),this.log("  peek <expr> | p <expr>     : Inspect property/expression with formatted JSON/tree","info"),this.log('  give <id> [lvl] [tier] [b] : Equip/Upgrade weapon (e.g. "give chain_arc 6 1 0")',"info"),this.log("  remove <id> | rm <id>      : Unequip weapon from player inventory","info"),this.log("  slots <1-16>               : Adjust total available weapon slots","info"),this.log("  weapons                    : Catalog of all 25+ registered weapon definitions","info"),this.log("  god                        : Toggle God Mode (invulnerability)","info"),this.log("  heal [amount]              : Restore player health & shields","info"),this.log("  killall                    : Instantly terminate all active enemies","info"),this.log("  spawn <arch> [count] [fac] : Spawn enemies (basic, tank, ranged, boss)","info"),this.log("  gnosis <amt>               : Grant persistent Gnosis currency","info"),this.log("  zone <idx|name>            : Jump/warp to specific subnet zone","info"),this.log("  speed <mult>               : Adjust game timescale (0.1 to 5.0x)","info"),this.log("  dump                       : Detailed ASCII snapshot of game telemetry","info"),this.log("  clear | cls                : Clear terminal output","info"),this.log("  <any JS expression>        : Evaluated in scope with {game, sim, state, player, enemies, meta}","dim")}lastTabPrefix="";tabCandidates=[];tabCandidateIndex=-1;autocomplete(){const e=this.inputElement.value,t=this.inputElement.selectionStart??e.length,i=e.slice(0,t);if(this.tabCandidates.length>0&&i===this.lastTabPrefix){this.tabCandidateIndex=(this.tabCandidateIndex+1)%this.tabCandidates.length;const l=this.tabCandidates[this.tabCandidateIndex];this.applyCompletion(l,e,t);return}this.tabCandidates=[],this.tabCandidateIndex=-1;const n=i.trimStart().split(/\s+/),s=n.length<=1&&!i.endsWith(" "),r=n[n.length-1]||"";let a=[],o=i.lastIndexOf(r);if(r.includes(".")){const l=r.lastIndexOf("."),c=r.slice(0,l),d=r.slice(l+1).toLowerCase();try{const h={game:this.game,sim:this.sim,state:this.sim?.state,player:this.sim?.state.player,enemies:this.sim?.state.enemies,meta:this.sim?.metaManager,dev:this,window},u=new Function(...Object.keys(h),`return (${c});`)(...Object.values(h));if(u&&(typeof u=="object"||typeof u=="function")){const m=new Set;let v=u,M=0;for(;v&&M<3;)Object.getOwnPropertyNames(v).forEach(p=>{p.startsWith("__")||m.add(p)}),v=Object.getPrototypeOf(v),M++;a=Array.from(m).filter(p=>p.toLowerCase().startsWith(d)).sort().map(p=>`${r.slice(0,l+1)}${p}`)}}catch{}}else if(s)a=["break","breaks","unbreak","step","continue","freeze","peek","give","remove","slots","weapons","god","heal","killall","spawn","gnosis","zone","curse","speed","dump","clear","cls","help"].filter(l=>l.startsWith(r.toLowerCase()));else{const l=n[0].toLowerCase(),c=n.length-(i.endsWith(" ")?0:1);l==="give"||l==="remove"?a=Object.keys(Ot).filter(d=>d.startsWith(r.toLowerCase())):l==="spawn"?c===1?a=["basic","fast","tank","ranged","splitter","debuff_cloud","boss"].filter(d=>d.startsWith(r.toLowerCase())):c===3&&(a=["ice","daemons","viruses","legacy","countermeasures"].filter(d=>d.startsWith(r.toLowerCase()))):l==="zone"?a=["0","1","2","3","4",...Xt.map(d=>d.id)].filter(d=>d.toLowerCase().startsWith(r.toLowerCase())):l==="peek"?a=["player","state","enemies","zone","meta","breaks",...Object.keys(Ot)].filter(d=>d.toLowerCase().startsWith(r.toLowerCase())):l==="unbreak"?this.sim&&(a=Array.from(this.sim.breakpoints.values()).map(d=>d.id.toString()).filter(d=>d.startsWith(r))):l==="slots"&&(a=["1","2","3","4","5","6","7","8"].filter(d=>d.startsWith(r)))}if(a.length!==0)if(a.length===1)this.applyCompletion(a[0]+" ",e,t,o,r.length),this.log(`→ Autocompleted: ${a[0]}`,"dim");else{const l=this.findLongestCommonPrefix(a);l.length>r.length&&this.applyCompletion(l,e,t,o,r.length),this.log(`[TAB MATCHES (${a.length})]:`,"info");const c=a.slice(0,15).join("  ");this.log(`  ${c}${a.length>15?" ...":""}`,"dim"),this.tabCandidates=a,this.tabCandidateIndex=-1,this.lastTabPrefix=this.inputElement.value.slice(0,this.inputElement.selectionStart??this.inputElement.value.length)}}findLongestCommonPrefix(e){if(!e.length)return"";let t=e[0];for(let i=1;i<e.length;i++)for(;!e[i].startsWith(t);)if(t=t.slice(0,-1),!t)return"";return t}applyCompletion(e,t,i,n,s){if(n!==void 0&&s!==void 0){const r=t.slice(0,n),a=t.slice(n+s);this.inputElement.value=r+e+a;const o=n+e.length;this.inputElement.setSelectionRange(o,o)}else{const r=t.slice(0,i).lastIndexOf(" "),a=r>=0?t.slice(0,r+1):"",o=t.slice(i);this.inputElement.value=a+e+o;const l=a.length+e.length;this.inputElement.setSelectionRange(l,l)}this.lastTabPrefix=this.inputElement.value.slice(0,this.inputElement.selectionStart??this.inputElement.value.length)}exposeGlobal(){window.__CYBER_DEV__={dev:this,game:this.game,sim:this.sim,get state(){return this.sim?.state},get player(){return this.sim?.state.player},get enemies(){return this.sim?.state.enemies},get meta(){return this.sim?.metaManager},exec:e=>this.execute(e),step:(e=1)=>this.step(e),give:(e,t,i,n)=>this.sim?.giveWeapon(e,t,i,n),slots:e=>this.sim?.setSlots(e),killall:()=>this.sim?.killAllEnemies(),spawn:(e,t)=>this.sim?.spawnEnemy(e),god:()=>(this.sim&&(this.sim.godMode=!this.sim.godMode),this.sim?.godMode)}}},Yu=class{container;soundSystem;controls;metaManager;hud;devConsole;timescale=1;currentRenderer;renderers=new Map;sim=null;lastTimeMs=0;running=!1;constructor(){this.container=document.getElementById("app-container")||document.body,this.soundSystem=new Vu,this.controls=new Wu,this.metaManager=new Na,this.hud=new Ku(this.container),this.devConsole=new qu(this.container,this),this.setupRenderers(),this.bindEvents(),this.hud.showPreRunModal(this.metaManager),window.addEventListener("resize",()=>{this.currentRenderer&&this.currentRenderer.resize(window.innerWidth,window.innerHeight)}),this.lastTimeMs=performance.now(),requestAnimationFrame(this.gameLoop.bind(this))}setupRenderers(){const e=new Gu,t=new Hu,i=new zu;this.renderers.set("three_wireframe",e),this.renderers.set("ascii_2d",t),this.renderers.set("ascii_3d",i),this.switchRenderer("three_wireframe")}switchRenderer(e){this.currentRenderer&&this.currentRenderer.destroy();const t=this.renderers.get(e)||this.renderers.get("three_wireframe");this.currentRenderer=t,this.currentRenderer.init(this.container),this.currentRenderer.resize(window.innerWidth,window.innerHeight)}bindEvents(){this.hud.onStartRun=(s,r,a,o)=>{this.soundSystem.init(),this.startRun(s,r,a,o)},this.hud.onSelectUpgrade=s=>{this.sim&&(this.sim.selectUpgradeChoice(s),this.soundSystem.playLevelUpArp())},this.controls.onCardSelectKey=s=>{this.hud.selectCard(s)},this.hud.onToggleAim=()=>{this.controls.toggleAimMode()},this.hud.onToggleMute=()=>{this.soundSystem.init(),this.soundSystem.toggleMute()};const e=()=>{this.sim&&!this.sim.state.gameOver&&!this.sim.state.victory&&!this.sim.state.levelUpChoices&&(this.sim.state.paused=!this.sim.state.paused,this.sim.state.paused?this.hud.showPauseModal(this.sim.state):this.hud.closeModal())};this.hud.onTogglePause=e,this.controls.onTogglePause=e;const t=()=>{const s=["three_wireframe","ascii_2d","ascii_3d"],r=this.currentRenderer?.id||"three_wireframe",a=(s.indexOf(r)+1)%s.length;this.switchRenderer(s[a])};this.hud.onSwitchRenderer=s=>{this.switchRenderer(s)},this.hud.onCycleRenderer=t,this.hud.onToggleDevConsole=()=>this.devConsole.toggle(),window.addEventListener("keydown",s=>{s.key==="F2"&&(s.preventDefault(),t())});let i=0,n=0;window.addEventListener("click",s=>{const r=s.target;if(r&&r.closest(".hud-header-title")){const a=Date.now();a-n<600?(i++,i>=5&&(i=0,this.devConsole.toggle())):i=1,n=a}}),this.controls.onKonamiSuccess=()=>{this.metaManager.unlockAsciiRenderers(),this.switchRenderer("ascii_2d"),this.soundSystem.playLevelUpArp(),alert("0xKONAMI ACCEPTED: ASCII TERMINAL MATRIX UNLOCKED")}}startRun(e,t,i,n){const s=el(e,i,n);this.sim=new Zo(s,t,this.metaManager),this.devConsole.setSim(this.sim),this.sim.hookBus.register("sound_dispatcher",{onHit:({enemy:r})=>{this.soundSystem.playHitCrunch()},onKill:()=>{this.soundSystem.playEnemyDeathGlitch()},onDamaged:()=>{this.soundSystem.playHitCrunch()},onRevive:()=>{this.soundSystem.playRevivalPulse()}}),this.running=!0}gameLoop(e){const t=Math.min((e-this.lastTimeMs)/1e3,.05)*this.timescale;this.lastTimeMs=e,this.sim&&this.running&&(this.sim.update(t,this.controls.moveVector,this.controls.isCursorAim,this.controls.cursorWorldPos),(this.sim.state.gameOver||this.sim.state.victory)&&(this.running=!1,this.hud.showGameOverModal(this.sim.state,this.metaManager)),this.hud.update(this.sim.state),this.currentRenderer.render(this.sim.state,t)),requestAnimationFrame(this.gameLoop.bind(this))}};window.addEventListener("DOMContentLoaded",()=>{new Yu});
